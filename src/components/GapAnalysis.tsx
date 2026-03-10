import { motion } from "framer-motion";
import { CheckCircle2, XCircle, BookOpen, ExternalLink } from "lucide-react";
import type { AnalysisResult } from "@/lib/analyzer";

interface GapAnalysisProps {
  result: AnalysisResult;
}

const GapAnalysis = ({ result }: GapAnalysisProps) => {
  return (
    <div className="space-y-6">
      {/* Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="gradient-card border border-border rounded-lg p-6 text-center"
      >
        <p className="text-sm font-mono uppercase tracking-wide text-muted-foreground mb-2">Overall Match</p>
        <div className="relative inline-flex items-center justify-center">
          <svg className="w-32 h-32" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(220 14% 18%)" strokeWidth="8" />
            <circle
              cx="60" cy="60" r="50" fill="none"
              stroke="hsl(175 80% 50%)"
              strokeWidth="8"
              strokeDasharray={`${result.overallScore * 3.14} 314`}
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
              className="transition-all duration-1000"
            />
          </svg>
          <span className="absolute text-3xl font-mono font-bold text-foreground">
            {result.overallScore}%
          </span>
        </div>
      </motion.div>

      {/* Executive Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="gradient-card border border-border rounded-lg p-6 bg-primary/5"
      >
        <h3 className="text-sm font-mono uppercase tracking-wide text-primary mb-3 flex items-center gap-2">
          Candidate Analysis
        </h3>
        <p className="text-sm text-foreground/90 leading-relaxed">
          {result.executiveSummary}
        </p>
      </motion.div>

      {/* Category breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="gradient-card border border-border rounded-lg p-6"
      >
        <h3 className="text-sm font-mono uppercase tracking-wide text-muted-foreground mb-4">Category Breakdown</h3>
        <div className="space-y-3">
          {result.categoryScores.map((cs, i) => (
            <div key={i}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-foreground font-medium">{cs.category}</span>
                <span className="font-mono text-primary">{cs.matchPercent}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${cs.matchPercent}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className="h-full bg-primary rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Matched Skills */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="gradient-card border border-border rounded-lg p-6"
      >
        <h3 className="text-sm font-mono uppercase tracking-wide text-muted-foreground mb-3 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-primary" /> Matched Skills ({result.matchedSkills.length})
        </h3>
        <div className="flex flex-wrap gap-2">
          {result.matchedSkills.map((skill, i) => (
            <span key={i} className="px-2.5 py-1 text-xs font-mono rounded-md bg-primary/10 text-primary border border-primary/20">
              {skill}
            </span>
          ))}
          {result.matchedSkills.length === 0 && (
            <p className="text-xs text-muted-foreground">No overlapping skills found</p>
          )}
        </div>
      </motion.div>

      {/* Missing Skills */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="gradient-card border border-border rounded-lg p-6"
      >
        <h3 className="text-sm font-mono uppercase tracking-wide text-muted-foreground mb-3 flex items-center gap-2">
          <XCircle className="w-4 h-4 text-destructive" /> Missing Skills ({result.missingSkills.length})
        </h3>
        <div className="flex flex-wrap gap-2">
          {result.missingSkills.map((skill, i) => (
            <span key={i} className="px-2.5 py-1 text-xs font-mono rounded-md bg-destructive/10 text-destructive border border-destructive/20">
              {skill}
            </span>
          ))}
          {result.missingSkills.length === 0 && (
            <p className="text-xs text-muted-foreground">No gaps detected — great match!</p>
          )}
        </div>
      </motion.div>

      {/* Course Recommendations */}
      {result.recommendations.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="gradient-card border border-border rounded-lg p-6"
        >
          <h3 className="text-sm font-mono uppercase tracking-wide text-muted-foreground mb-4 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-chart-3" /> Recommended Courses
          </h3>
          <div className="space-y-3">
            {result.recommendations.map((rec, i) => (
              <div key={i} className="border border-border rounded-md p-3">
                <p className="text-xs font-mono text-destructive mb-2">
                  Missing: <span className="font-semibold">{rec.skill}</span>
                </p>
                {rec.courses.map((course, j) => (
                  <a
                    key={j}
                    href={course.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs text-foreground hover:text-primary transition-colors py-1"
                  >
                    <ExternalLink className="w-3 h-3 shrink-0" />
                    <span>{course.title}</span>
                    <span className="text-muted-foreground ml-auto">{course.platform}</span>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default GapAnalysis;
