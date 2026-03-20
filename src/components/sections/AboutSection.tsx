import SectionWrapper from "@/components/SectionWrapper";
import { Code, Gamepad2, Globe, Headset } from "lucide-react";

const highlights = [
  { icon: Gamepad2, label: "Unity Development" },
  { icon: Code, label: "C# Programming" },
  { icon: Globe, label: "Multiplayer Systems" },
  { icon: Headset, label: "XR/VR Development" },
];

const AboutSection = () => (
  <SectionWrapper id="about" title="// ABOUT ME">
    <div className="glass-card p-8 md:p-12">
      <p className="text-muted-foreground leading-relaxed mb-8 max-w-3xl">
        A passionate Unity Game Developer with deep expertise in C# programming, gameplay mechanics, 
        multiplayer networking, and XR/VR development. I specialize in architecting immersive interactive 
        experiences — from physics-based gameplay systems to real-time multiplayer environments and 
        enterprise VR training solutions. Every project is built with clean architecture, performant code, 
        and player-first design thinking.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-muted/20 border border-muted/30 transition-colors hover:border-primary/30">
              <Icon className="w-6 h-6 text-primary" />
              <span className="text-xs font-mono tracking-wider text-muted-foreground text-center">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  </SectionWrapper>
);

export default AboutSection;
