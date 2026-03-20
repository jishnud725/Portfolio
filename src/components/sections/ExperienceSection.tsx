import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";

const experiences = [
  {
    role: "XR Developer",
    company: "Immersive Tech Studio",
    duration: "2023 – Present",
    points: [
      "Developed VR training simulations using Unity XR Toolkit",
      "Implemented hand tracking and spatial interaction systems",
      "Built multiplayer VR prototypes with Photon networking",
      "Designed and optimized XR UI systems for enterprise clients",
    ],
  },
  {
    role: "Unity Game Developer",
    company: "Indie Game Lab",
    duration: "2021 – 2023",
    points: [
      "Architected gameplay systems for mobile and PC platforms",
      "Built real-time multiplayer infrastructure using Netcode",
      "Created AI behavior trees for NPC and enemy systems",
      "Optimized rendering pipelines for 60fps target on mobile",
    ],
  },
];

const ExperienceSection = () => (
  <SectionWrapper id="experience" title="// DEPLOYMENT LOG">
    <div className="space-y-6">
      {experiences.map((exp, i) => (
        <motion.div
          key={exp.role}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15, duration: 0.5 }}
          className="glass-card p-6 md:p-8 relative"
        >
          {/* Timeline indicator */}
          <div className="absolute left-0 top-8 w-1 h-8 rounded-r bg-gradient-to-b from-primary to-secondary" />

          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 pl-4">
            <div>
              <h3 className="font-mono text-lg text-foreground">{exp.role}</h3>
              <p className="text-sm text-primary/80 font-mono">{exp.company}</p>
            </div>
            <span className="text-xs font-mono text-muted-foreground tracking-wider mt-2 md:mt-0">{exp.duration}</span>
          </div>

          <ul className="space-y-2 pl-4">
            {exp.points.map((p) => (
              <li key={p} className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="text-primary mt-1.5 text-[8px]">▶</span>
                {p}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default ExperienceSection;
