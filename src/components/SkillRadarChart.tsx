import { motion } from "framer-motion";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import type { AnalysisResult } from "@/lib/analyzer";

interface SkillRadarChartProps {
  result: AnalysisResult;
}

const SkillRadarChart = ({ result }: SkillRadarChartProps) => {
  const data = result.categoryScores.map(cs => ({
    category: cs.category.length > 15 ? cs.category.slice(0, 13) + "…" : cs.category,
    fullCategory: cs.category,
    match: cs.matchPercent,
    resume: Math.min(cs.resumeScore * 10, 100),
    job: Math.min(cs.jobScore * 10, 100),
  }));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.1 }}
      className="gradient-card border border-border rounded-lg p-6"
    >
      <h3 className="text-sm font-mono uppercase tracking-wide text-muted-foreground mb-4">
        Skill Match Radar
      </h3>
      <div className="h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
            <PolarGrid stroke="hsl(220 14% 20%)" />
            <PolarAngleAxis
              dataKey="category"
              tick={{ fill: "hsl(210 20% 70%)", fontSize: 11, fontFamily: "JetBrains Mono" }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fill: "hsl(215 12% 40%)", fontSize: 10 }}
            />
            <Radar name="Match %" dataKey="match" stroke="hsl(175 80% 50%)" fill="hsl(175 80% 50%)" fillOpacity={0.25} strokeWidth={2} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default SkillRadarChart;
