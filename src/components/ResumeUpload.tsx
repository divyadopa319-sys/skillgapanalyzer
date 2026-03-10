import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Upload, FileText, X, CheckCircle2 } from "lucide-react";

interface ResumeUploadProps {
  onFileSelected: (file: File) => void;
  isProcessing: boolean;
}

const ResumeUpload = ({ onFileSelected, isProcessing }: ResumeUploadProps) => {
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === "dragenter" || e.type === "dragover");
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file?.type === "application/pdf") {
      setFileName(file.name);
      onFileSelected(file);
    }
  }, [onFileSelected]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      onFileSelected(file);
    }
  }, [onFileSelected]);

  const clearFile = () => setFileName(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <label className="block text-sm font-medium text-foreground mb-3 font-mono tracking-wide uppercase">
        Resume (PDF)
      </label>
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 cursor-pointer ${
          dragActive
            ? "border-primary bg-primary/5 glow-primary"
            : fileName
            ? "border-primary/40 bg-primary/5"
            : "border-border hover:border-muted-foreground"
        }`}
      >
        <input
          type="file"
          accept=".pdf"
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        {isProcessing ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-muted-foreground">Extracting text from PDF...</p>
          </div>
        ) : fileName ? (
          <div className="flex items-center justify-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-primary" />
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              <span className="text-sm font-mono text-foreground">{fileName}</span>
            </div>
            <button onClick={clearFile} className="ml-2 text-muted-foreground hover:text-destructive transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <Upload className="w-10 h-10 text-muted-foreground" />
            <div>
              <p className="text-sm text-foreground font-medium">Drop your resume here</p>
              <p className="text-xs text-muted-foreground mt-1">or click to browse • PDF only</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ResumeUpload;
