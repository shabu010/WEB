import {
  FileText, Image, FileVideo, Music, Archive, Type, Code, Sparkles,
  FileDown, FilePlus, FileUp, Scissors, RotateCcw, Droplets, Lock, Unlock,
  Layers, Minimize2, Eye, Palette, Crop, FlipHorizontal, CircleDot,
  Table, FileCode, FileJson, Hash, Link, Braces, QrCode, Key, Shield
} from "lucide-react";

export type ToolCategory = "pdf" | "image" | "document" | "video" | "audio" | "archive" | "text" | "developer" | "extra";

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  icon: any;
  acceptedFormats: string;
  outputFormat: string;
  isTextTool?: boolean;
}

export const categoryInfo: Record<ToolCategory, { label: string; colorVar: string; description: string }> = {
  pdf: { label: "PDF Tools", colorVar: "--tool-pdf", description: "Convert, merge, split, and edit PDF files" },
  image: { label: "Image Tools", colorVar: "--tool-image", description: "Convert, resize, crop, and edit images" },
  document: { label: "Document Tools", colorVar: "--tool-document", description: "Convert between document formats" },
  video: { label: "Video Tools", colorVar: "--tool-video", description: "Convert and edit video files" },
  audio: { label: "Audio Tools", colorVar: "--tool-audio", description: "Convert and edit audio files" },
  archive: { label: "Archive Tools", colorVar: "--tool-archive", description: "Compress and extract archive files" },
  text: { label: "Text Tools", colorVar: "--tool-text", description: "Text processing and analysis utilities" },
  developer: { label: "Developer Tools", colorVar: "--tool-developer", description: "JSON, Base64, URL encoding utilities" },
  extra: { label: "Extra Tools", colorVar: "--tool-extra", description: "QR codes, passwords, colors and more" },
};

export const tools: Tool[] = [
  // PDF TOOLS
  { id: "pdf-to-jpg", name: "PDF to JPG", description: "Convert PDF pages to JPG images", category: "pdf", icon: FileDown, acceptedFormats: ".pdf", outputFormat: "jpg" },
  { id: "jpg-to-pdf", name: "JPG to PDF", description: "Convert JPG images to PDF document", category: "pdf", icon: FilePlus, acceptedFormats: ".jpg,.jpeg,.png,.webp", outputFormat: "pdf" },
  { id: "merge-pdf", name: "Merge PDF", description: "Combine multiple PDFs into one", category: "pdf", icon: Layers, acceptedFormats: ".pdf", outputFormat: "pdf" },
  { id: "split-pdf", name: "Split PDF", description: "Split PDF into separate pages", category: "pdf", icon: Scissors, acceptedFormats: ".pdf", outputFormat: "pdf" },
  { id: "compress-pdf", name: "Compress PDF", description: "Reduce PDF file size", category: "pdf", icon: Minimize2, acceptedFormats: ".pdf", outputFormat: "pdf" },
  { id: "rotate-pdf", name: "Rotate PDF", description: "Rotate PDF pages", category: "pdf", icon: RotateCcw, acceptedFormats: ".pdf", outputFormat: "pdf" },
  { id: "watermark-pdf", name: "Watermark PDF", description: "Add watermark text to PDF", category: "pdf", icon: Droplets, acceptedFormats: ".pdf", outputFormat: "pdf" },
  { id: "protect-pdf", name: "Protect PDF", description: "Add password protection to PDF", category: "pdf", icon: Lock, acceptedFormats: ".pdf", outputFormat: "pdf" },
  { id: "pdf-to-text", name: "PDF to Text", description: "Extract text content from PDF", category: "pdf", icon: FileText, acceptedFormats: ".pdf", outputFormat: "txt" },
  { id: "text-to-pdf", name: "Text to PDF", description: "Convert text file to PDF", category: "pdf", icon: FileUp, acceptedFormats: ".txt", outputFormat: "pdf" },
  { id: "pdf-to-word", name: "PDF to Word", description: "Convert PDF to DOCX format", category: "pdf", icon: FileText, acceptedFormats: ".pdf", outputFormat: "docx" },
  { id: "word-to-pdf", name: "Word to PDF", description: "Convert Word documents to PDF", category: "pdf", icon: FileUp, acceptedFormats: ".docx,.doc", outputFormat: "pdf" },
  { id: "pdf-to-excel", name: "PDF to Excel", description: "Extract tables from PDF to Excel", category: "pdf", icon: Table, acceptedFormats: ".pdf", outputFormat: "csv" },
  { id: "extract-pdf-pages", name: "Extract PDF Pages", description: "Extract specific pages from PDF", category: "pdf", icon: FileDown, acceptedFormats: ".pdf", outputFormat: "pdf" },
  { id: "remove-pdf-pages", name: "Remove PDF Pages", description: "Remove pages from PDF", category: "pdf", icon: Scissors, acceptedFormats: ".pdf", outputFormat: "pdf" },
  { id: "pdf-metadata", name: "PDF Metadata Viewer", description: "View metadata of PDF files", category: "pdf", icon: Eye, acceptedFormats: ".pdf", outputFormat: "json" },

  // IMAGE TOOLS
  { id: "jpg-to-png", name: "JPG to PNG", description: "Convert JPG images to PNG format", category: "image", icon: Image, acceptedFormats: ".jpg,.jpeg", outputFormat: "png" },
  { id: "png-to-jpg", name: "PNG to JPG", description: "Convert PNG images to JPG format", category: "image", icon: Image, acceptedFormats: ".png", outputFormat: "jpg" },
  { id: "webp-to-jpg", name: "WEBP to JPG", description: "Convert WEBP images to JPG", category: "image", icon: Image, acceptedFormats: ".webp", outputFormat: "jpg" },
  { id: "jpg-to-webp", name: "JPG to WEBP", description: "Convert JPG images to WEBP", category: "image", icon: Image, acceptedFormats: ".jpg,.jpeg", outputFormat: "webp" },
  { id: "png-to-webp", name: "PNG to WEBP", description: "Convert PNG images to WEBP", category: "image", icon: Image, acceptedFormats: ".png", outputFormat: "webp" },
  { id: "webp-to-png", name: "WEBP to PNG", description: "Convert WEBP images to PNG", category: "image", icon: Image, acceptedFormats: ".webp", outputFormat: "png" },
  { id: "bmp-to-jpg", name: "BMP to JPG", description: "Convert BMP images to JPG", category: "image", icon: Image, acceptedFormats: ".bmp", outputFormat: "jpg" },
  { id: "jpg-to-bmp", name: "JPG to BMP", description: "Convert JPG images to BMP", category: "image", icon: Image, acceptedFormats: ".jpg,.jpeg", outputFormat: "bmp" },
  { id: "image-to-pdf", name: "Image to PDF", description: "Convert images to PDF document", category: "image", icon: FilePlus, acceptedFormats: ".jpg,.jpeg,.png,.webp,.bmp", outputFormat: "pdf" },
  { id: "resize-image", name: "Resize Image", description: "Resize image to custom dimensions", category: "image", icon: Minimize2, acceptedFormats: ".jpg,.jpeg,.png,.webp,.bmp", outputFormat: "png" },
  { id: "crop-image", name: "Crop Image", description: "Crop image to specific area", category: "image", icon: Crop, acceptedFormats: ".jpg,.jpeg,.png,.webp,.bmp", outputFormat: "png" },
  { id: "rotate-image", name: "Rotate Image", description: "Rotate image by degrees", category: "image", icon: RotateCcw, acceptedFormats: ".jpg,.jpeg,.png,.webp,.bmp", outputFormat: "png" },
  { id: "flip-image", name: "Flip Image", description: "Flip image horizontally or vertically", category: "image", icon: FlipHorizontal, acceptedFormats: ".jpg,.jpeg,.png,.webp,.bmp", outputFormat: "png" },
  { id: "compress-image", name: "Compress Image", description: "Reduce image file size", category: "image", icon: Minimize2, acceptedFormats: ".jpg,.jpeg,.png,.webp", outputFormat: "jpg" },
  { id: "image-to-base64", name: "Image to Base64", description: "Convert image to Base64 string", category: "image", icon: Code, acceptedFormats: ".jpg,.jpeg,.png,.webp,.bmp,.gif", outputFormat: "txt" },
  { id: "blur-image", name: "Blur Image", description: "Apply blur effect to image", category: "image", icon: CircleDot, acceptedFormats: ".jpg,.jpeg,.png,.webp", outputFormat: "png" },
  { id: "sharpen-image", name: "Sharpen Image", description: "Sharpen image details", category: "image", icon: Eye, acceptedFormats: ".jpg,.jpeg,.png,.webp", outputFormat: "png" },
  { id: "image-metadata", name: "Image Metadata Viewer", description: "View EXIF data from images", category: "image", icon: Eye, acceptedFormats: ".jpg,.jpeg,.png,.webp,.tiff", outputFormat: "json" },
  { id: "image-color-picker", name: "Image Color Picker", description: "Pick colors from images", category: "image", icon: Palette, acceptedFormats: ".jpg,.jpeg,.png,.webp,.bmp", outputFormat: "" },

  // DOCUMENT TOOLS
  { id: "docx-to-txt", name: "DOCX to TXT", description: "Extract text from Word documents", category: "document", icon: FileText, acceptedFormats: ".docx", outputFormat: "txt" },
  { id: "docx-to-html", name: "DOCX to HTML", description: "Convert Word documents to HTML", category: "document", icon: FileCode, acceptedFormats: ".docx", outputFormat: "html" },
  { id: "markdown-to-html", name: "Markdown to HTML", description: "Convert Markdown to HTML", category: "document", icon: FileCode, acceptedFormats: ".md,.markdown,.txt", outputFormat: "html" },
  { id: "html-to-markdown", name: "HTML to Markdown", description: "Convert HTML to Markdown", category: "document", icon: FileText, acceptedFormats: ".html,.htm", outputFormat: "md" },
  { id: "csv-to-json", name: "CSV to JSON", description: "Convert CSV data to JSON format", category: "document", icon: FileJson, acceptedFormats: ".csv", outputFormat: "json" },
  { id: "json-to-csv", name: "JSON to CSV", description: "Convert JSON data to CSV format", category: "document", icon: Table, acceptedFormats: ".json", outputFormat: "csv" },
  { id: "txt-to-docx", name: "TXT to DOCX", description: "Convert plain text to Word format", category: "document", icon: FileUp, acceptedFormats: ".txt", outputFormat: "docx" },
  { id: "html-to-docx", name: "HTML to DOCX", description: "Convert HTML to Word document", category: "document", icon: FileUp, acceptedFormats: ".html,.htm", outputFormat: "docx" },
  { id: "excel-to-csv", name: "Excel to CSV", description: "Convert Excel spreadsheet to CSV", category: "document", icon: Table, acceptedFormats: ".xlsx,.xls", outputFormat: "csv" },
  { id: "csv-to-excel", name: "CSV to Excel", description: "Convert CSV to Excel spreadsheet", category: "document", icon: Table, acceptedFormats: ".csv", outputFormat: "xlsx" },

  // VIDEO TOOLS
  { id: "mp4-to-avi", name: "MP4 to AVI", description: "Convert MP4 video to AVI format", category: "video", icon: FileVideo, acceptedFormats: ".mp4", outputFormat: "avi" },
  { id: "avi-to-mp4", name: "AVI to MP4", description: "Convert AVI video to MP4 format", category: "video", icon: FileVideo, acceptedFormats: ".avi", outputFormat: "mp4" },
  { id: "mp4-to-mov", name: "MP4 to MOV", description: "Convert MP4 video to MOV format", category: "video", icon: FileVideo, acceptedFormats: ".mp4", outputFormat: "mov" },
  { id: "mov-to-mp4", name: "MOV to MP4", description: "Convert MOV video to MP4 format", category: "video", icon: FileVideo, acceptedFormats: ".mov", outputFormat: "mp4" },
  { id: "mp4-to-mkv", name: "MP4 to MKV", description: "Convert MP4 video to MKV format", category: "video", icon: FileVideo, acceptedFormats: ".mp4", outputFormat: "mkv" },
  { id: "mkv-to-mp4", name: "MKV to MP4", description: "Convert MKV video to MP4 format", category: "video", icon: FileVideo, acceptedFormats: ".mkv", outputFormat: "mp4" },
  { id: "video-to-gif", name: "Video to GIF", description: "Convert video clip to animated GIF", category: "video", icon: Image, acceptedFormats: ".mp4,.webm,.mov", outputFormat: "gif" },
  { id: "compress-video", name: "Compress Video", description: "Reduce video file size", category: "video", icon: Minimize2, acceptedFormats: ".mp4,.avi,.mov,.mkv,.webm", outputFormat: "mp4" },
  { id: "extract-audio", name: "Extract Audio", description: "Extract audio track from video", category: "video", icon: Music, acceptedFormats: ".mp4,.avi,.mov,.mkv,.webm", outputFormat: "mp3" },
  { id: "trim-video", name: "Trim Video", description: "Cut video to specific duration", category: "video", icon: Scissors, acceptedFormats: ".mp4,.webm,.mov", outputFormat: "mp4" },
  { id: "rotate-video", name: "Rotate Video", description: "Rotate video orientation", category: "video", icon: RotateCcw, acceptedFormats: ".mp4,.webm,.mov", outputFormat: "mp4" },

  // AUDIO TOOLS
  { id: "mp3-to-wav", name: "MP3 to WAV", description: "Convert MP3 audio to WAV format", category: "audio", icon: Music, acceptedFormats: ".mp3", outputFormat: "wav" },
  { id: "wav-to-mp3", name: "WAV to MP3", description: "Convert WAV audio to MP3 format", category: "audio", icon: Music, acceptedFormats: ".wav", outputFormat: "mp3" },
  { id: "mp3-to-ogg", name: "MP3 to OGG", description: "Convert MP3 audio to OGG format", category: "audio", icon: Music, acceptedFormats: ".mp3", outputFormat: "ogg" },
  { id: "ogg-to-mp3", name: "OGG to MP3", description: "Convert OGG audio to MP3 format", category: "audio", icon: Music, acceptedFormats: ".ogg", outputFormat: "mp3" },
  { id: "audio-compressor", name: "Audio Compressor", description: "Reduce audio file size", category: "audio", icon: Minimize2, acceptedFormats: ".mp3,.wav,.ogg,.aac", outputFormat: "mp3" },
  { id: "audio-cutter", name: "Audio Cutter", description: "Cut audio to specific duration", category: "audio", icon: Scissors, acceptedFormats: ".mp3,.wav,.ogg", outputFormat: "mp3" },
  { id: "mp3-to-aac", name: "MP3 to AAC", description: "Convert MP3 to AAC format", category: "audio", icon: Music, acceptedFormats: ".mp3", outputFormat: "aac" },
  { id: "aac-to-mp3", name: "AAC to MP3", description: "Convert AAC to MP3 format", category: "audio", icon: Music, acceptedFormats: ".aac", outputFormat: "mp3" },

  // ARCHIVE TOOLS
  { id: "zip-extractor", name: "ZIP Extractor", description: "Extract files from ZIP archive", category: "archive", icon: Archive, acceptedFormats: ".zip", outputFormat: "zip" },
  { id: "create-zip", name: "Create ZIP", description: "Compress files into ZIP archive", category: "archive", icon: Archive, acceptedFormats: "*", outputFormat: "zip" },
  { id: "tar-to-zip", name: "TAR to ZIP", description: "Convert TAR archive to ZIP", category: "archive", icon: Archive, acceptedFormats: ".tar,.tar.gz,.tgz", outputFormat: "zip" },
  { id: "zip-to-tar", name: "ZIP to TAR", description: "Convert ZIP archive to TAR", category: "archive", icon: Archive, acceptedFormats: ".zip", outputFormat: "tar" },
  { id: "rar-extractor", name: "RAR Extractor", description: "Extract files from RAR archive", category: "archive", icon: Archive, acceptedFormats: ".rar", outputFormat: "zip" },
  { id: "7z-extractor", name: "7Z Extractor", description: "Extract files from 7Z archive", category: "archive", icon: Archive, acceptedFormats: ".7z", outputFormat: "zip" },

  // TEXT TOOLS
  { id: "word-counter", name: "Word Counter", description: "Count words, characters, and sentences", category: "text", icon: Hash, acceptedFormats: "", outputFormat: "", isTextTool: true },
  { id: "character-counter", name: "Character Counter", description: "Count characters with/without spaces", category: "text", icon: Hash, acceptedFormats: "", outputFormat: "", isTextTool: true },
  { id: "remove-duplicate-lines", name: "Remove Duplicate Lines", description: "Remove duplicate lines from text", category: "text", icon: Type, acceptedFormats: "", outputFormat: "", isTextTool: true },
  { id: "text-sorter", name: "Text Sorter", description: "Sort lines alphabetically", category: "text", icon: Type, acceptedFormats: "", outputFormat: "", isTextTool: true },
  { id: "text-case-converter", name: "Text Case Converter", description: "Convert text between cases", category: "text", icon: Type, acceptedFormats: "", outputFormat: "", isTextTool: true },
  { id: "random-text-generator", name: "Random Text Generator", description: "Generate random Lorem Ipsum text", category: "text", icon: Type, acceptedFormats: "", outputFormat: "", isTextTool: true },

  // DEVELOPER TOOLS
  { id: "json-formatter", name: "JSON Formatter", description: "Format and beautify JSON data", category: "developer", icon: Braces, acceptedFormats: "", outputFormat: "", isTextTool: true },
  { id: "json-validator", name: "JSON Validator", description: "Validate JSON syntax", category: "developer", icon: Braces, acceptedFormats: "", outputFormat: "", isTextTool: true },
  { id: "base64-encode", name: "Base64 Encode", description: "Encode text to Base64 format", category: "developer", icon: Code, acceptedFormats: "", outputFormat: "", isTextTool: true },
  { id: "base64-decode", name: "Base64 Decode", description: "Decode Base64 to plain text", category: "developer", icon: Code, acceptedFormats: "", outputFormat: "", isTextTool: true },
  { id: "url-encoder", name: "URL Encoder", description: "Encode text for URLs", category: "developer", icon: Link, acceptedFormats: "", outputFormat: "", isTextTool: true },
  { id: "url-decoder", name: "URL Decoder", description: "Decode URL-encoded text", category: "developer", icon: Link, acceptedFormats: "", outputFormat: "", isTextTool: true },
  { id: "html-formatter", name: "HTML Formatter", description: "Format and beautify HTML code", category: "developer", icon: FileCode, acceptedFormats: "", outputFormat: "", isTextTool: true },
  { id: "css-minifier", name: "CSS Minifier", description: "Minify CSS code", category: "developer", icon: FileCode, acceptedFormats: "", outputFormat: "", isTextTool: true },

  // EXTRA TOOLS
  { id: "qr-code-generator", name: "QR Code Generator", description: "Generate QR codes from text/URLs", category: "extra", icon: QrCode, acceptedFormats: "", outputFormat: "png", isTextTool: true },
  { id: "qr-code-scanner", name: "QR Code Scanner", description: "Scan and decode QR codes from images", category: "extra", icon: QrCode, acceptedFormats: ".jpg,.jpeg,.png,.webp,.bmp", outputFormat: "" },
  { id: "password-generator", name: "Password Generator", description: "Generate secure random passwords", category: "extra", icon: Key, acceptedFormats: "", outputFormat: "", isTextTool: true },
  { id: "uuid-generator", name: "UUID Generator", description: "Generate unique UUID identifiers", category: "extra", icon: Shield, acceptedFormats: "", outputFormat: "", isTextTool: true },
  { id: "color-converter", name: "Color Converter", description: "Convert between HEX, RGB, HSL colors", category: "extra", icon: Palette, acceptedFormats: "", outputFormat: "", isTextTool: true },
  { id: "file-size-reducer", name: "File Size Reducer", description: "Reduce file size by compression", category: "extra", icon: Minimize2, acceptedFormats: ".jpg,.jpeg,.png,.webp", outputFormat: "jpg" },
  { id: "screenshot-to-pdf", name: "Screenshot to PDF", description: "Convert screenshots to PDF", category: "extra", icon: FileUp, acceptedFormats: ".jpg,.jpeg,.png,.webp,.bmp", outputFormat: "pdf" },
  { id: "base64-to-image", name: "Base64 to Image", description: "Convert Base64 string to image file", category: "extra", icon: Image, acceptedFormats: "", outputFormat: "png", isTextTool: true },
];

export function getToolsByCategory(category: ToolCategory): Tool[] {
  return tools.filter(t => t.category === category);
}

export function getToolById(id: string): Tool | undefined {
  return tools.find(t => t.id === id);
}

export const categories: ToolCategory[] = ["pdf", "image", "document", "video", "audio", "archive", "text", "developer", "extra"];
