import { motion } from "framer-motion";

interface NeonProgressBarProps {
  label: string;
  percentage: number;
  delay?: number;
}

const NeonProgressBar = ({ label, percentage, delay = 0 }: NeonProgressBarProps) => (
  <div className="space-y-2">
    <div className="flex justify-between items-center">
      <span className="text-sm font-mono tracking-wider text-foreground/80">{label}</span>
      <span className="text-xs font-mono tabular-nums text-muted-foreground">{percentage}%</span>
    </div>
    <div className="neon-progress-track">
      <motion.div
        className="neon-progress-fill"
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay, ease: "easeOut" }}
      />
    </div>
  </div>
);

export default NeonProgressBar;
