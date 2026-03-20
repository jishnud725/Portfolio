import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Reversi Master Game",
    desc: "Classic strategy board game with AI opponent and online multiplayer modes.",
    tech: ["Unity", "C#", "Minimax AI", "Netcode"],
  },
  {
    title: "Multiplayer Shooter Prototype",
    desc: "Fast-paced FPS prototype with real-time networking, lobby systems, and matchmaking.",
    tech: ["Unity", "Photon", "C#", "FPS Mechanics"],
  },
  {
    title: "VR PPE Training System",
    desc: "Enterprise VR training application for personal protective equipment compliance.",
    tech: ["Unity XR", "VR Interaction", "Hand Tracking", "Training"],
  },
  {
    title: "Water Pipeline Monitoring",
    desc: "Simulation system for monitoring and visualizing water pipeline networks.",
    tech: ["Unity", "Firebase", "IoT", "Data Viz"],
  },
  {
    title: "Hostage Rescue Shooter",
    desc: "Tactical shooter with AI-driven hostage scenarios and dynamic difficulty.",
    tech: ["Unity", "C#", "AI Behavior Trees", "VFX"],
  },
];

const ProjectsSection = () => (
  <SectionWrapper id="projects" title="// PROJECT ARCHIVE">
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project, i) => (
        <motion.div
          key={project.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          whileHover={{ y: -5 }}
          className="glass-card glass-card-hover p-6 flex flex-col"
        >
          {/* Thumbnail placeholder */}
          <div className="relative aspect-video rounded-2xl overflow-hidden mb-5 border border-muted/20 bg-muted/10">
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-mono text-xs text-muted-foreground tracking-widest uppercase">
                {project.title.split(" ")[0]}
              </span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          </div>

          <h3 className="font-mono text-lg text-foreground mb-2">{project.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{project.desc}</p>

          <div className="flex flex-wrap gap-2 mb-5">
            {project.tech.map((t) => (
              <span key={t} className="tag-chip">{t}</span>
            ))}
          </div>

          <div className="flex gap-3">
            <Button variant="neonPrimary" size="sm" className="flex-1 gap-2">
              <ExternalLink className="w-3 h-3" /> Play Demo
            </Button>
            <Button variant="neonGhost" size="sm" className="flex-1 gap-2">
              <Github className="w-3 h-3" /> View Code
            </Button>
          </div>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default ProjectsSection;
