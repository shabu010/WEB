import { motion } from "framer-motion";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";

interface ConversionProgressProps {
  status: "idle" | "processing" | "done" | "error";
  message?: string;
}

const ConversionProgress = ({ status, message }: ConversionProgressProps) => {
  if (status === "idle") return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-center gap-3 rounded-xl border p-4 ${
        status === "processing"
          ? "border-primary/30 bg-primary/5"
          : status === "done"
          ? "border-accent/30 bg-accent/5"
          : "border-destructive/30 bg-destructive/5"
      }`}
    >
      {status === "processing" && (
        <Loader2 className="h-5 w-5 animate-spin text-primary" />
      )}
      {status === "done" && (
        <CheckCircle2 className="h-5 w-5 text-accent" />
      )}
      {status === "error" && (
        <AlertCircle className="h-5 w-5 text-destructive" />
      )}
      <span className="text-sm font-medium text-foreground">
        {message || (status === "processing" ? "Converting..." : status === "done" ? "Conversion complete!" : "An error occurred")}
      </span>
    </motion.div>
  );
};

export default ConversionProgress;
