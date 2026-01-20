import { motion } from "framer-motion";

interface StatCardProps {
  value: string;
  label: string;
  delay: number;
}

export function StatCard({ value, label, delay }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="text-center p-6"
    >
      <div className="text-4xl md:text-5xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2">
        {value}
      </div>
      <div className="text-muted-foreground font-medium">{label}</div>
    </motion.div>
  );
}
