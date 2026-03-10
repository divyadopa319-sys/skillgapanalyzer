import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import ResumeUpload from "@/components/ResumeUpload";
import JobDescriptionInput from "@/components/JobDescriptionInput";
import SkillRadarChart from "@/components/SkillRadarChart";
import GapAnalysis from "@/components/GapAnalysis";
import { extractTextFromPDF } from "@/lib/pdfParser";
import { type AnalysisResult } from "@/lib/analyzer";
import { analyzeResumeWithGemini } from "@/lib/gemini";
import { toast } from "sonner";
import { SettingsModal } from "@/components/SettingsModal";
import { Settings } from "lucide-react";

const Index = () => {
  const [resumeText, setResumeText] = useState<string>("");
  const [jobDescriptions, setJobDescriptions] = useState<string[]>([""]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [apiKey, setApiKey] = useState("");

  // Initialize API key on mount
  useState(() => {
    const savedKey = localStorage.getItem("GEMINI_API_KEY");
    if (savedKey) setApiKey(savedKey);
  });

  const handleFileSelected = async (file: File) => {
    setIsProcessing(true);
    try {
      const text = await extractTextFromPDF(file);
      setResumeText(text);
      toast.success("Resume parsed successfully");
    } catch {
      toast.error("Failed to parse PDF. Please try another file.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAnalyze = async () => {
    const validJDs = jobDescriptions.filter(jd => jd.trim().length > 0);
    if (!resumeText) {
      toast.error("Please upload a resume first");
      return;
    }
    if (validJDs.length === 0) {
      toast.error("Please add at least one job description");
      return;
    }

    if (!apiKey) {
      toast.error("Please configure your Gemini API Key in the Settings first.");
      setIsSettingsOpen(true);
      return;
    }

    setIsAnalyzing(true);
    try {
      const analysis = await analyzeResumeWithGemini(apiKey, resumeText, validJDs);
      setResult(analysis);
      toast.success("Analysis complete!");
    } catch (e: any) {
      console.error(e);
      toast.error(e.message || "Failed to analyze resume. Check your API Key and try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen gradient-hero">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-primary/20 flex items-center justify-center">
              <BarChart3 className="w-4 h-4 text-primary" />
            </div>
            <h1 className="text-lg font-mono font-bold text-foreground tracking-tight">
              SkillGap<span className="text-primary">Analyzer</span>
            </h1>
          </div>
          <div className="flex items-center">
            <Button variant="ghost" size="icon" onClick={() => setIsSettingsOpen(true)} className="text-muted-foreground hover:text-foreground">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <SettingsModal
        open={isSettingsOpen}
        onOpenChange={setIsSettingsOpen}
        onKeySaved={setApiKey}
      />

      <main className="container max-w-6xl mx-auto px-4 py-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Find your <span className="text-gradient-primary">skill gaps</span> instantly
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm">
            Upload your resume, paste job descriptions, and get an AI-powered analysis of what you need to learn to land your dream role.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Column */}
          <div className="space-y-6">
            <ResumeUpload onFileSelected={handleFileSelected} isProcessing={isProcessing} />
            <JobDescriptionInput jobDescriptions={jobDescriptions} onChange={setJobDescriptions} />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Button
                onClick={handleAnalyze}
                disabled={isAnalyzing || isProcessing || !resumeText}
                className="w-full h-12 text-sm font-mono uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 glow-primary transition-all disabled:opacity-40"
              >
                {isAnalyzing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                    Analyzing...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Analyze Skill Gap
                  </div>
                )}
              </Button>
            </motion.div>
          </div>

          {/* Results Column */}
          <div>
            {result ? (
              <div className="space-y-6">
                <SkillRadarChart result={result} />
                <GapAnalysis result={result} />
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="gradient-card border border-border rounded-lg p-12 text-center h-full flex flex-col items-center justify-center min-h-[400px]"
              >
                <BarChart3 className="w-16 h-16 text-muted-foreground/30 mb-4" />
                <p className="text-muted-foreground text-sm">
                  Your competitive dashboard will appear here
                </p>
                <p className="text-muted-foreground/60 text-xs mt-1">
                  Upload a resume and add job descriptions to begin
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
