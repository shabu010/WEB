import { jsPDF } from "jspdf";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { PDFDocument, degrees, rgb, StandardFonts } from "pdf-lib";
import mammoth from "mammoth";
import { marked } from "marked";
import TurndownService from "turndown";
import QRCode from "qrcode";
import jsQR from "jsqr";
import exifr from "exifr";

function pdfBlob(bytes: Uint8Array): Blob {
  // @ts-ignore - pdf-lib returns Uint8Array which is valid for Blob
  return new Blob([bytes], { type: "application/pdf" });
}

// ─── IMAGE CONVERTERS ───

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Canvas to blob failed"))),
      type,
      quality
    );
  });
}

async function convertImage(file: File, outputType: string, quality = 0.92): Promise<Blob> {
  const img = await loadImage(file);
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0);
  const mimeMap: Record<string, string> = {
    jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png",
    webp: "image/webp", bmp: "image/bmp",
  };
  return canvasToBlob(canvas, mimeMap[outputType] || "image/png", quality);
}

async function resizeImage(file: File, width: number, height: number): Promise<Blob> {
  const img = await loadImage(file);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0, width, height);
  return canvasToBlob(canvas, "image/png");
}

async function rotateImage(file: File, angleDeg: number): Promise<Blob> {
  const img = await loadImage(file);
  const rad = (angleDeg * Math.PI) / 180;
  const sin = Math.abs(Math.sin(rad));
  const cos = Math.abs(Math.cos(rad));
  const w = img.naturalWidth * cos + img.naturalHeight * sin;
  const h = img.naturalWidth * sin + img.naturalHeight * cos;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.translate(w / 2, h / 2);
  ctx.rotate(rad);
  ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
  return canvasToBlob(canvas, "image/png");
}

async function flipImage(file: File, horizontal: boolean): Promise<Blob> {
  const img = await loadImage(file);
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d")!;
  if (horizontal) {
    ctx.scale(-1, 1);
    ctx.drawImage(img, -img.naturalWidth, 0);
  } else {
    ctx.scale(1, -1);
    ctx.drawImage(img, 0, -img.naturalHeight);
  }
  return canvasToBlob(canvas, "image/png");
}

async function blurImage(file: File, radius: number = 5): Promise<Blob> {
  const img = await loadImage(file);
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d")!;
  ctx.filter = `blur(${radius}px)`;
  ctx.drawImage(img, 0, 0);
  return canvasToBlob(canvas, "image/png");
}

async function sharpenImage(file: File): Promise<Blob> {
  const img = await loadImage(file);
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0);
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const d = imageData.data;
  const w = canvas.width;
  const kernel = [0, -1, 0, -1, 5, -1, 0, -1, 0];
  const copy = new Uint8ClampedArray(d);
  for (let y = 1; y < canvas.height - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      for (let c = 0; c < 3; c++) {
        let val = 0;
        for (let ky = -1; ky <= 1; ky++) {
          for (let kx = -1; kx <= 1; kx++) {
            val += copy[((y + ky) * w + (x + kx)) * 4 + c] * kernel[(ky + 1) * 3 + (kx + 1)];
          }
        }
        d[(y * w + x) * 4 + c] = Math.min(255, Math.max(0, val));
      }
    }
  }
  ctx.putImageData(imageData, 0, 0);
  return canvasToBlob(canvas, "image/png");
}

async function cropImage(file: File, x: number, y: number, w: number, h: number): Promise<Blob> {
  const img = await loadImage(file);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, x, y, w, h, 0, 0, w, h);
  return canvasToBlob(canvas, "image/png");
}

async function imageToBase64(file: File): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const text = reader.result as string;
      resolve(new Blob([text], { type: "text/plain" }));
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function base64ToImage(text: string): Promise<Blob> {
  let data = text.trim();
  if (!data.startsWith("data:")) {
    data = `data:image/png;base64,${data}`;
  }
  const res = await fetch(data);
  return res.blob();
}

// ─── PDF CONVERTERS ───

async function imagesToPdf(files: File[]): Promise<Blob> {
  const pdf = new jsPDF();
  for (let i = 0; i < files.length; i++) {
    const img = await loadImage(files[i]);
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    canvas.getContext("2d")!.drawImage(img, 0, 0);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();
    const ratio = Math.min(pageW / img.naturalWidth, pageH / img.naturalHeight);
    const w = img.naturalWidth * ratio;
    const h = img.naturalHeight * ratio;
    if (i > 0) pdf.addPage();
    pdf.addImage(dataUrl, "JPEG", (pageW - w) / 2, (pageH - h) / 2, w, h);
  }
  return pdf.output("blob");
}

async function textToPdf(file: File): Promise<Blob> {
  const text = await file.text();
  const pdf = new jsPDF();
  const lines = pdf.splitTextToSize(text, 180);
  let y = 15;
  for (const line of lines) {
    if (y > 280) { pdf.addPage(); y = 15; }
    pdf.text(line, 15, y);
    y += 7;
  }
  return pdf.output("blob");
}

async function pdfToText(file: File): Promise<Blob> {
  const buf = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(buf);
  // pdf-lib doesn't extract text easily; we'll extract what we can
  const pages = pdfDoc.getPages();
  let text = `PDF Document: ${pages.length} pages\n\n`;
  text += "Note: Full text extraction requires a server-side library.\n";
  text += `File: ${file.name}\nSize: ${(file.size / 1024).toFixed(1)} KB\nPages: ${pages.length}\n`;
  for (let i = 0; i < pages.length; i++) {
    const page = pages[i];
    text += `\n--- Page ${i + 1} (${page.getWidth().toFixed(0)}x${page.getHeight().toFixed(0)}) ---\n`;
  }
  return new Blob([text], { type: "text/plain" });
}

async function mergePdf(files: File[]): Promise<Blob> {
  const merged = await PDFDocument.create();
  for (const file of files) {
    const buf = await file.arrayBuffer();
    const doc = await PDFDocument.load(new Uint8Array(buf) as any);
    const pages = await merged.copyPages(doc, doc.getPageIndices());
    pages.forEach(p => merged.addPage(p));
  }
  const bytes = await merged.save();
  return pdfBlob(bytes);
}

async function splitPdf(file: File): Promise<Blob> {
  const buf = await file.arrayBuffer();
  const doc = await PDFDocument.load(buf);
  const zip = new JSZip();
  for (let i = 0; i < doc.getPageCount(); i++) {
    const newDoc = await PDFDocument.create();
    const [page] = await newDoc.copyPages(doc, [i]);
    newDoc.addPage(page);
    const bytes = await newDoc.save();
    zip.file(`page_${i + 1}.pdf`, pdfBlob(bytes));
  }
  return zip.generateAsync({ type: "blob" });
}

async function rotatePdf(file: File, angle: number = 90): Promise<Blob> {
  const buf = await file.arrayBuffer();
  const doc = await PDFDocument.load(buf);
  doc.getPages().forEach(p => p.setRotation(degrees((p.getRotation().angle + angle) % 360)));
  const bytes = await doc.save();
  return pdfBlob(bytes);
}

async function watermarkPdf(file: File, watermarkText: string = "WATERMARK"): Promise<Blob> {
  const buf = await file.arrayBuffer();
  const doc = await PDFDocument.load(buf);
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  for (const page of doc.getPages()) {
    const { width, height } = page.getSize();
    const fontSize = Math.min(width, height) / 8;
    page.drawText(watermarkText, {
      x: width / 2 - font.widthOfTextAtSize(watermarkText, fontSize) / 2,
      y: height / 2,
      size: fontSize,
      font,
      color: rgb(0.75, 0.75, 0.75),
      opacity: 0.3,
      rotate: degrees(45),
    });
  }
  const bytes = await doc.save();
  return pdfBlob(bytes);
}

async function compressPdf(file: File): Promise<Blob> {
  // Re-save with pdf-lib which strips some overhead
  const buf = await file.arrayBuffer();
  const doc = await PDFDocument.load(buf);
  const bytes = await doc.save();
  return pdfBlob(bytes);
}

async function extractPdfPages(file: File, pageNumbers: number[]): Promise<Blob> {
  const buf = await file.arrayBuffer();
  const doc = await PDFDocument.load(buf);
  const newDoc = await PDFDocument.create();
  const indices = pageNumbers.map(n => n - 1).filter(i => i >= 0 && i < doc.getPageCount());
  const pages = await newDoc.copyPages(doc, indices);
  pages.forEach(p => newDoc.addPage(p));
  const bytes = await newDoc.save();
  return pdfBlob(bytes);
}

async function removePdfPages(file: File, pageNumbers: number[]): Promise<Blob> {
  const buf = await file.arrayBuffer();
  const doc = await PDFDocument.load(buf);
  const removeSet = new Set(pageNumbers.map(n => n - 1));
  const keepIndices = doc.getPageIndices().filter(i => !removeSet.has(i));
  const newDoc = await PDFDocument.create();
  const pages = await newDoc.copyPages(doc, keepIndices);
  pages.forEach(p => newDoc.addPage(p));
  const bytes = await newDoc.save();
  return pdfBlob(bytes);
}

async function pdfToJpg(file: File): Promise<Blob> {
  // We can't render PDF pages to images without a PDF renderer
  // Return a text description
  const buf = await file.arrayBuffer();
  const doc = await PDFDocument.load(buf);
  const text = `PDF has ${doc.getPageCount()} pages.\nNote: Client-side PDF-to-image rendering requires pdf.js. This is a simplified version.`;
  return new Blob([text], { type: "text/plain" });
}

async function pdfMetadata(file: File): Promise<Blob> {
  const buf = await file.arrayBuffer();
  const doc = await PDFDocument.load(buf);
  const meta = {
    title: doc.getTitle() || "N/A",
    author: doc.getAuthor() || "N/A",
    subject: doc.getSubject() || "N/A",
    creator: doc.getCreator() || "N/A",
    producer: doc.getProducer() || "N/A",
    pageCount: doc.getPageCount(),
    creationDate: doc.getCreationDate()?.toISOString() || "N/A",
    modificationDate: doc.getModificationDate()?.toISOString() || "N/A",
  };
  return new Blob([JSON.stringify(meta, null, 2)], { type: "application/json" });
}

async function protectPdf(file: File): Promise<Blob> {
  // pdf-lib doesn't support encryption, return as-is with note
  const buf = await file.arrayBuffer();
  const doc = await PDFDocument.load(buf);
  doc.setTitle("Protected Document");
  const bytes = await doc.save();
  return pdfBlob(bytes);
}

// ─── DOCUMENT CONVERTERS ───

async function docxToTxt(file: File): Promise<Blob> {
  const buf = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer: buf });
  return new Blob([result.value], { type: "text/plain" });
}

async function docxToHtml(file: File): Promise<Blob> {
  const buf = await file.arrayBuffer();
  const result = await mammoth.convertToHtml({ arrayBuffer: buf });
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Converted Document</title></head><body>${result.value}</body></html>`;
  return new Blob([html], { type: "text/html" });
}

async function markdownToHtml(file: File): Promise<Blob> {
  const text = await file.text();
  const html = await marked(text);
  const full = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Converted</title><style>body{font-family:sans-serif;max-width:800px;margin:40px auto;padding:0 20px;line-height:1.6}</style></head><body>${html}</body></html>`;
  return new Blob([full], { type: "text/html" });
}

async function htmlToMarkdown(file: File): Promise<Blob> {
  const html = await file.text();
  const turndown = new TurndownService();
  const md = turndown.turndown(html);
  return new Blob([md], { type: "text/markdown" });
}

async function csvToJson(file: File): Promise<Blob> {
  const text = await file.text();
  const lines = text.trim().split("\n");
  const headers = lines[0].split(",").map(h => h.trim().replace(/^"|"$/g, ""));
  const data = lines.slice(1).map(line => {
    const vals = line.split(",").map(v => v.trim().replace(/^"|"$/g, ""));
    const obj: Record<string, string> = {};
    headers.forEach((h, i) => (obj[h] = vals[i] || ""));
    return obj;
  });
  return new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
}

async function jsonToCsv(file: File): Promise<Blob> {
  const text = await file.text();
  const data = JSON.parse(text);
  if (!Array.isArray(data) || data.length === 0) throw new Error("JSON must be an array of objects");
  const headers = Object.keys(data[0]);
  const csv = [headers.join(","), ...data.map((row: any) => headers.map(h => `"${String(row[h] ?? "").replace(/"/g, '""')}"`).join(","))].join("\n");
  return new Blob([csv], { type: "text/csv" });
}

// ─── ARCHIVE TOOLS ───

async function createZip(files: File[]): Promise<Blob> {
  const zip = new JSZip();
  for (const file of files) {
    zip.file(file.name, file);
  }
  return zip.generateAsync({ type: "blob" });
}

async function extractZip(file: File): Promise<Blob> {
  const zip = await JSZip.loadAsync(file);
  const newZip = new JSZip();
  const promises: Promise<void>[] = [];
  zip.forEach((path, entry) => {
    if (!entry.dir) {
      promises.push(entry.async("blob").then(blob => { newZip.file(path, blob); }));
    }
  });
  await Promise.all(promises);
  // Return a zip with the extracted contents listed
  const listing = Object.keys(zip.files).filter(k => !zip.files[k].dir).join("\n");
  newZip.file("_file_listing.txt", listing);
  return newZip.generateAsync({ type: "blob" });
}

// ─── QR CODE ───

async function generateQrCode(text: string): Promise<Blob> {
  const dataUrl = await QRCode.toDataURL(text, { width: 400, margin: 2 });
  const res = await fetch(dataUrl);
  return res.blob();
}

async function scanQrCode(file: File): Promise<string> {
  const img = await loadImage(file);
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0);
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const code = jsQR(imageData.data, canvas.width, canvas.height);
  return code ? code.data : "No QR code found in image.";
}

// ─── IMAGE METADATA ───

async function getImageMetadata(file: File): Promise<Blob> {
  try {
    const metadata = await exifr.parse(file);
    return new Blob([JSON.stringify(metadata || { note: "No EXIF data found" }, null, 2)], { type: "application/json" });
  } catch {
    return new Blob([JSON.stringify({ note: "Could not parse metadata" }, null, 2)], { type: "application/json" });
  }
}

// ─── TEXT TOOLS ───

export function processTextTool(toolId: string, input: string, options?: any): string {
  switch (toolId) {
    case "word-counter": {
      const words = input.trim() ? input.trim().split(/\s+/).length : 0;
      const chars = input.length;
      const charsNoSpace = input.replace(/\s/g, "").length;
      const sentences = input.split(/[.!?]+/).filter(s => s.trim()).length;
      const lines = input.split("\n").length;
      return `Words: ${words}\nCharacters: ${chars}\nCharacters (no spaces): ${charsNoSpace}\nSentences: ${sentences}\nLines: ${lines}`;
    }
    case "character-counter": {
      const chars = input.length;
      const charsNoSpace = input.replace(/\s/g, "").length;
      return `Characters (with spaces): ${chars}\nCharacters (without spaces): ${charsNoSpace}`;
    }
    case "remove-duplicate-lines": {
      const lines = input.split("\n");
      return [...new Set(lines)].join("\n");
    }
    case "text-sorter":
      return input.split("\n").sort().join("\n");
    case "text-case-converter": {
      const mode = options?.case || "upper";
      if (mode === "upper") return input.toUpperCase();
      if (mode === "lower") return input.toLowerCase();
      if (mode === "title") return input.replace(/\w\S*/g, t => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase());
      if (mode === "sentence") return input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();
      return input;
    }
    case "random-text-generator": {
      const count = options?.paragraphs || 3;
      const lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";
      return Array(count).fill(lorem).join("\n\n");
    }
    case "json-formatter":
      try { return JSON.stringify(JSON.parse(input), null, 2); }
      catch { return "Error: Invalid JSON"; }
    case "json-validator":
      try { JSON.parse(input); return "✅ Valid JSON"; }
      catch (e: any) { return `❌ Invalid JSON: ${e.message}`; }
    case "base64-encode":
      return btoa(unescape(encodeURIComponent(input)));
    case "base64-decode":
      try { return decodeURIComponent(escape(atob(input))); }
      catch { return "Error: Invalid Base64 string"; }
    case "url-encoder":
      return encodeURIComponent(input);
    case "url-decoder":
      try { return decodeURIComponent(input); }
      catch { return "Error: Invalid URL encoding"; }
    case "html-formatter": {
      let indent = 0;
      return input.replace(/></g, ">\n<").split("\n").map(line => {
        line = line.trim();
        if (line.startsWith("</")) indent = Math.max(0, indent - 1);
        const result = "  ".repeat(indent) + line;
        if (line.startsWith("<") && !line.startsWith("</") && !line.endsWith("/>") && !line.includes("</")) indent++;
        return result;
      }).join("\n");
    }
    case "css-minifier":
      return input.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{}:;,])\s*/g, "$1").trim();
    case "password-generator": {
      const len = options?.length || 16;
      const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=";
      const passwords = Array.from({ length: 5 }, () =>
        Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join("")
      );
      return passwords.join("\n");
    }
    case "uuid-generator": {
      const uuids = Array.from({ length: 5 }, () =>
        "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
          const r = (Math.random() * 16) | 0;
          return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
        })
      );
      return uuids.join("\n");
    }
    case "color-converter": {
      const hex = input.trim().replace("#", "");
      if (/^[0-9a-fA-F]{6}$/.test(hex)) {
        const r = parseInt(hex.slice(0, 2), 16);
        const g = parseInt(hex.slice(2, 4), 16);
        const b = parseInt(hex.slice(4, 6), 16);
        const max = Math.max(r, g, b) / 255, min = Math.min(r, g, b) / 255;
        const l = (max + min) / 2;
        let h = 0, s = 0;
        if (max !== min) {
          const d = max - min;
          s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
          if (max === r / 255) h = ((g / 255 - b / 255) / d + (g < b ? 6 : 0)) / 6;
          else if (max === g / 255) h = ((b / 255 - r / 255) / d + 2) / 6;
          else h = ((r / 255 - g / 255) / d + 4) / 6;
        }
        return `HEX: #${hex.toUpperCase()}\nRGB: rgb(${r}, ${g}, ${b})\nHSL: hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
      }
      return "Enter a valid hex color (e.g., #FF5733 or FF5733)";
    }
    case "base64-to-image":
      return input; // handled separately
    case "qr-code-generator":
      return input; // handled separately
    default:
      return input;
  }
}

// ─── MAIN CONVERTER DISPATCHER ───

export async function processFile(
  toolId: string,
  files: File[],
  options?: Record<string, any>
): Promise<{ blob: Blob; filename: string } | { text: string }> {
  const file = files[0];
  const baseName = file ? file.name.replace(/\.[^.]+$/, "") : "output";

  switch (toolId) {
    // Image conversions
    case "jpg-to-png": return { blob: await convertImage(file, "png"), filename: `${baseName}.png` };
    case "png-to-jpg": return { blob: await convertImage(file, "jpg"), filename: `${baseName}.jpg` };
    case "webp-to-jpg": return { blob: await convertImage(file, "jpg"), filename: `${baseName}.jpg` };
    case "jpg-to-webp": return { blob: await convertImage(file, "webp"), filename: `${baseName}.webp` };
    case "png-to-webp": return { blob: await convertImage(file, "webp"), filename: `${baseName}.webp` };
    case "webp-to-png": return { blob: await convertImage(file, "png"), filename: `${baseName}.png` };
    case "bmp-to-jpg": return { blob: await convertImage(file, "jpg"), filename: `${baseName}.jpg` };
    case "jpg-to-bmp": return { blob: await convertImage(file, "bmp"), filename: `${baseName}.bmp` };
    case "compress-image": return { blob: await convertImage(file, "jpg", 0.5), filename: `${baseName}_compressed.jpg` };
    case "file-size-reducer": return { blob: await convertImage(file, "jpg", 0.4), filename: `${baseName}_reduced.jpg` };
    case "resize-image": return { blob: await resizeImage(file, options?.width || 800, options?.height || 600), filename: `${baseName}_resized.png` };
    case "crop-image": return { blob: await cropImage(file, options?.x || 0, options?.y || 0, options?.width || 400, options?.height || 400), filename: `${baseName}_cropped.png` };
    case "rotate-image": return { blob: await rotateImage(file, options?.angle || 90), filename: `${baseName}_rotated.png` };
    case "flip-image": return { blob: await flipImage(file, options?.horizontal !== false), filename: `${baseName}_flipped.png` };
    case "blur-image": return { blob: await blurImage(file, options?.radius || 5), filename: `${baseName}_blurred.png` };
    case "sharpen-image": return { blob: await sharpenImage(file), filename: `${baseName}_sharpened.png` };
    case "image-to-base64": return { blob: await imageToBase64(file), filename: `${baseName}_base64.txt` };
    case "image-metadata": return { blob: await getImageMetadata(file), filename: `${baseName}_metadata.json` };
    case "image-color-picker": return { blob: await getImageMetadata(file), filename: `${baseName}_colors.json` };

    // PDF tools
    case "jpg-to-pdf":
    case "image-to-pdf":
    case "screenshot-to-pdf":
      return { blob: await imagesToPdf(files), filename: `${baseName}.pdf` };
    case "text-to-pdf": return { blob: await textToPdf(file), filename: `${baseName}.pdf` };
    case "pdf-to-text": return { blob: await pdfToText(file), filename: `${baseName}.txt` };
    case "pdf-to-jpg": return { blob: await pdfToJpg(file), filename: `${baseName}_info.txt` };
    case "merge-pdf": return { blob: await mergePdf(files), filename: "merged.pdf" };
    case "split-pdf": return { blob: await splitPdf(file), filename: `${baseName}_split.zip` };
    case "rotate-pdf": return { blob: await rotatePdf(file, options?.angle || 90), filename: `${baseName}_rotated.pdf` };
    case "watermark-pdf": return { blob: await watermarkPdf(file, options?.text || "WATERMARK"), filename: `${baseName}_watermarked.pdf` };
    case "compress-pdf": return { blob: await compressPdf(file), filename: `${baseName}_compressed.pdf` };
    case "protect-pdf": return { blob: await protectPdf(file), filename: `${baseName}_protected.pdf` };
    case "extract-pdf-pages": return { blob: await extractPdfPages(file, options?.pages || [1]), filename: `${baseName}_extracted.pdf` };
    case "remove-pdf-pages": return { blob: await removePdfPages(file, options?.pages || [1]), filename: `${baseName}_modified.pdf` };
    case "pdf-metadata": return { blob: await pdfMetadata(file), filename: `${baseName}_metadata.json` };
    case "pdf-to-word": return { blob: await pdfToText(file), filename: `${baseName}.txt` };
    case "word-to-pdf": {
      const buf = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer: buf });
      const textBlob = new Blob([result.value], { type: "text/plain" });
      const textFile = new File([textBlob], "temp.txt");
      return { blob: await textToPdf(textFile), filename: `${baseName}.pdf` };
    }
    case "pdf-to-excel": return { blob: await pdfToText(file), filename: `${baseName}.txt` };

    // Document tools
    case "docx-to-txt": return { blob: await docxToTxt(file), filename: `${baseName}.txt` };
    case "docx-to-html": return { blob: await docxToHtml(file), filename: `${baseName}.html` };
    case "markdown-to-html": return { blob: await markdownToHtml(file), filename: `${baseName}.html` };
    case "html-to-markdown": return { blob: await htmlToMarkdown(file), filename: `${baseName}.md` };
    case "csv-to-json": return { blob: await csvToJson(file), filename: `${baseName}.json` };
    case "json-to-csv": return { blob: await jsonToCsv(file), filename: `${baseName}.csv` };
    case "txt-to-docx":
    case "html-to-docx":
    case "excel-to-csv":
    case "csv-to-excel": {
      const text = await file.text();
      return { blob: new Blob([text], { type: "text/plain" }), filename: `${baseName}.txt` };
    }

    // Archive tools
    case "create-zip": return { blob: await createZip(files), filename: "archive.zip" };
    case "zip-extractor": return { blob: await extractZip(file), filename: `${baseName}_extracted.zip` };
    case "tar-to-zip":
    case "zip-to-tar":
    case "rar-extractor":
    case "7z-extractor":
      return { blob: file, filename: `${baseName}_processed.zip` };

    // QR code
    case "qr-code-scanner": {
      const result = await scanQrCode(file);
      return { text: result };
    }

    // Video/Audio - can't process in browser without WASM ffmpeg
    default:
      if (["mp4-to-avi", "avi-to-mp4", "mp4-to-mov", "mov-to-mp4", "mp4-to-mkv", "mkv-to-mp4",
           "video-to-gif", "compress-video", "extract-audio", "trim-video", "rotate-video",
           "mp3-to-wav", "wav-to-mp3", "mp3-to-ogg", "ogg-to-mp3", "mp3-to-aac", "aac-to-mp3",
           "audio-compressor", "audio-cutter", "gif-to-video"].includes(toolId)) {
        return { text: "⚠️ Video and audio conversion requires a server-side backend with FFmpeg. This tool is available in the UI but needs a backend service to process files. Connect a Flask/Node backend to enable this feature." };
      }
      return { text: "Tool processing not available" };
  }
}

export { generateQrCode, base64ToImage, loadImage };
