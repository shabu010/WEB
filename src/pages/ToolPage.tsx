import { useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { saveAs } from "file-saver";
import { motion } from "framer-motion";
import { ArrowLeft, Download, RotateCcw } from "lucide-react";
import { getToolById, categoryInfo } from "@/data/tools";
import FileUploader from "@/components/FileUploader";
import ConversionProgress from "@/components/ConversionProgress";
import { processFile, processTextTool, generateQrCode, base64ToImage } from "@/utils/converters";

const ToolPage = () => {
  const { id } = useParams<{ id: string }>();
  const tool = getToolById(id || "");

  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<"idle" | "processing" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultFilename, setResultFilename] = useState("");
  const [textInput, setTextInput] = useState("");
  const [textOutput, setTextOutput] = useState("");
  const [options, setOptions] = useState<Record<string, any>>({});

  const handleConvert = useCallback(async () => {
    if (!tool) return;
    if (tool.isTextTool) {
      if (tool.id === "qr-code-generator") {
        if (!textInput.trim()) return;
        setStatus("processing");
        try {
          const blob = await generateQrCode(textInput);
          setResultBlob(blob);
          setResultFilename("qrcode.png");
          setStatus("done");
          setMessage("QR code generated!");
        } catch (e: any) {
          setStatus("error");
          setMessage(e.message);
        }
        return;
      }
      if (tool.id === "base64-to-image") {
        if (!textInput.trim()) return;
        setStatus("processing");
        try {
          const blob = await base64ToImage(textInput);
          setResultBlob(blob);
          setResultFilename("image.png");
          setStatus("done");
          setMessage("Image generated from Base64!");
        } catch (e: any) {
          setStatus("error");
          setMessage(e.message);
        }
        return;
      }
      const result = processTextTool(tool.id, textInput, options);
      setTextOutput(result);
      return;
    }

    if (files.length === 0) return;
    setStatus("processing");
    setMessage("Processing your file...");
    setResultBlob(null);

    try {
      const result = await processFile(tool.id, files, options);
      if ("blob" in result) {
        setResultBlob(result.blob);
        setResultFilename(result.filename);
        setStatus("done");
        setMessage(`Conversion complete! File: ${result.filename}`);
      } else {
        setTextOutput(result.text);
        setStatus("done");
        setMessage("Processing complete!");
      }
    } catch (e: any) {
      setStatus("error");
      setMessage(e.message || "An error occurred during conversion");
    }
  }, [tool, files, textInput, options]);

  const handleDownload = useCallback(() => {
    if (resultBlob) saveAs(resultBlob, resultFilename);
  }, [resultBlob, resultFilename]);

  const handleReset = useCallback(() => {
    setFiles([]);
    setStatus("idle");
    setMessage("");
    setResultBlob(null);
    setTextInput("");
    setTextOutput("");
  }, []);

  if (!tool) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-foreground">Tool Not Found</h1>
        <Link to="/tools" className="mt-4 inline-block text-primary hover:underline">← Back to All Tools</Link>
      </div>
    );
  }

  const catInfo = categoryInfo[tool.category];
  const isMultiple = ["merge-pdf", "create-zip"].includes(tool.id);
  const needsOptions = ["resize-image", "crop-image", "rotate-image", "rotate-pdf", "watermark-pdf",
    "extract-pdf-pages", "remove-pdf-pages", "text-case-converter", "random-text-generator",
    "password-generator", "blur-image"].includes(tool.id);

  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <Link to="/tools" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> All Tools
      </Link>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-8 flex items-start gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl"
            style={{ backgroundColor: `hsl(var(${catInfo.colorVar}) / 0.12)`, color: `hsl(var(${catInfo.colorVar}))` }}>
            <tool.icon className="h-7 w-7" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">{tool.name}</h1>
            <p className="mt-1 text-muted-foreground">{tool.description}</p>
          </div>
        </div>

        {needsOptions && (
          <div className="mb-6 rounded-xl border border-border bg-card p-4">
            <h3 className="mb-3 font-display text-sm font-semibold text-foreground">Options</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {(tool.id === "resize-image" || tool.id === "crop-image") && (
                <>
                  <div>
                    <label className="mb-1 block text-xs text-muted-foreground">Width (px)</label>
                    <input type="number" value={options.width || 800} onChange={e => setOptions({ ...options, width: +e.target.value })}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-muted-foreground">Height (px)</label>
                    <input type="number" value={options.height || 600} onChange={e => setOptions({ ...options, height: +e.target.value })}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
                  </div>
                </>
              )}
              {(tool.id === "rotate-image" || tool.id === "rotate-pdf") && (
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">Angle</label>
                  <select value={options.angle || 90} onChange={e => setOptions({ ...options, angle: +e.target.value })}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm">
                    <option value={90}>90°</option><option value={180}>180°</option><option value={270}>270°</option>
                  </select>
                </div>
              )}
              {tool.id === "watermark-pdf" && (
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs text-muted-foreground">Watermark Text</label>
                  <input type="text" value={options.text || "WATERMARK"} onChange={e => setOptions({ ...options, text: e.target.value })}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
                </div>
              )}
              {(tool.id === "extract-pdf-pages" || tool.id === "remove-pdf-pages") && (
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs text-muted-foreground">Page Numbers (comma-separated)</label>
                  <input type="text" placeholder="1, 3, 5"
                    onChange={e => setOptions({ ...options, pages: e.target.value.split(",").map(n => parseInt(n.trim())).filter(Boolean) })}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
                </div>
              )}
              {tool.id === "text-case-converter" && (
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">Case</label>
                  <select value={options.case || "upper"} onChange={e => setOptions({ ...options, case: e.target.value })}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm">
                    <option value="upper">UPPERCASE</option><option value="lower">lowercase</option>
                    <option value="title">Title Case</option><option value="sentence">Sentence case</option>
                  </select>
                </div>
              )}
              {tool.id === "blur-image" && (
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">Blur Radius</label>
                  <input type="number" value={options.radius || 5} onChange={e => setOptions({ ...options, radius: +e.target.value })}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" min={1} max={50} />
                </div>
              )}
            </div>
          </div>
        )}

        {tool.isTextTool ? (
          <div className="mb-6 space-y-4">
            <textarea value={textInput} onChange={(e) => setTextInput(e.target.value)}
              placeholder="Enter text here..."
              className="min-h-[200px] w-full rounded-xl border border-border bg-card p-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 font-mono" />
            {textOutput && (
              <div className="rounded-xl border border-border bg-secondary/50 p-4">
                <h3 className="mb-2 font-display text-sm font-semibold text-foreground">Result</h3>
                <pre className="whitespace-pre-wrap text-sm text-foreground font-mono">{textOutput}</pre>
              </div>
            )}
          </div>
        ) : (
          <div className="mb-6">
            <FileUploader acceptedFormats={tool.acceptedFormats} multiple={isMultiple} onFilesSelected={setFiles} />
          </div>
        )}

        <ConversionProgress status={status} message={message} />

        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={handleConvert}
            disabled={status === "processing" || (!tool.isTextTool && files.length === 0) || (tool.isTextTool && !textInput.trim())}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:hover:scale-100">
            {status === "processing" ? "Converting..." : "Convert Now"}
          </button>

          {status === "done" && resultBlob && (
            <button onClick={handleDownload}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-accent bg-accent/10 px-6 py-3 text-sm font-semibold text-accent-foreground transition-all hover:bg-accent/20">
              <Download className="h-4 w-4" /> Download {resultFilename}
            </button>
          )}

          {status !== "idle" && (
            <button onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-xl bg-secondary px-6 py-3 text-sm font-medium text-secondary-foreground transition-all hover:bg-secondary/80">
              <RotateCcw className="h-4 w-4" /> Reset
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ToolPage;
