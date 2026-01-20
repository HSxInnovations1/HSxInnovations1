import { motion } from "framer-motion";
import { ExternalLink, Layers, Code } from "lucide-react";

interface ProjectCardProps {
  title: string;
  type: string;
  tech: string;
  link: string;
  delay: number;
}

export function ProjectCard({ title, type, tech, link, delay }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay }}
      className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col h-full"
    >
      {/* Decorative Header (since we don't have screenshots yet) */}
      <div className="h-32 bg-gradient-to-br from-primary/20 via-primary/5 to-accent/10 flex items-center justify-center">
        <Layers className="w-12 h-12 text-primary/40" />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold font-display mb-2">{title}</h3>
        
        <div className="space-y-3 mb-6 flex-grow">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Type:</span> {type}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Code className="w-4 h-4 text-primary" />
            {tech}
          </div>
        </div>

        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground font-medium text-sm transition-all duration-200 group w-full"
        >
          View Project
          <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </a>
      </div>
    </motion.div>
  );
}
