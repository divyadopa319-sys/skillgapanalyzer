import { motion } from "framer-motion";
import { Briefcase, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface JobDescriptionInputProps {
  jobDescriptions: string[];
  onChange: (descriptions: string[]) => void;
}

const JobDescriptionInput = ({ jobDescriptions, onChange }: JobDescriptionInputProps) => {
  const addDescription = () => onChange([...jobDescriptions, ""]);

  const updateDescription = (index: number, value: string) => {
    const updated = [...jobDescriptions];
    updated[index] = value;
    onChange(updated);
  };

  const removeDescription = (index: number) => {
    if (jobDescriptions.length > 1) {
      onChange(jobDescriptions.filter((_, i) => i !== index));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex items-center justify-between mb-3">
        <label className="text-sm font-medium text-foreground font-mono tracking-wide uppercase">
          Job Descriptions
        </label>
        <Button
          variant="ghost"
          size="sm"
          onClick={addDescription}
          className="text-primary hover:text-primary/80 hover:bg-primary/10 text-xs gap-1"
        >
          <Plus className="w-3 h-3" /> Add More
        </Button>
      </div>
      <div className="space-y-3">
        {jobDescriptions.map((jd, index) => (
          <div key={index} className="relative group">
            <div className="flex items-start gap-2">
              <Briefcase className="w-4 h-4 text-muted-foreground mt-3 shrink-0" />
              <textarea
                value={jd}
                onChange={(e) => updateDescription(index, e.target.value)}
                placeholder={`Paste job description #${index + 1} here...`}
                className="w-full min-h-[120px] bg-secondary border border-border rounded-lg p-3 text-sm text-foreground placeholder:text-muted-foreground resize-y focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-all font-sans"
              />
              {jobDescriptions.length > 1 && (
                <button
                  onClick={() => removeDescription(index)}
                  className="text-muted-foreground hover:text-destructive transition-colors mt-3 opacity-0 group-hover:opacity-100"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default JobDescriptionInput;
