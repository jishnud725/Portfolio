import SectionWrapper from "@/components/SectionWrapper";
import NeonProgressBar from "@/components/NeonProgressBar";

const skillCategories = [
  {
    title: "Game Development",
    skills: [
      { label: "Unity", pct: 95 },
      { label: "C#", pct: 92 },
      { label: "Game Mechanics", pct: 88 },
      { label: "Physics Systems", pct: 85 },
      { label: "Animation Systems", pct: 82 },
    ],
  },
  {
    title: "Multiplayer",
    skills: [
      { label: "Netcode for GameObjects", pct: 90 },
      { label: "Photon", pct: 85 },
      { label: "Lobby Systems", pct: 88 },
      { label: "Matchmaking", pct: 80 },
    ],
  },
  {
    title: "XR Development",
    skills: [
      { label: "VR Interaction", pct: 90 },
      { label: "XR Toolkit", pct: 88 },
      { label: "VR UI", pct: 85 },
      { label: "Hand Tracking", pct: 78 },
    ],
  },
  {
    title: "Tools",
    skills: [
      { label: "Git", pct: 90 },
      { label: "Blender", pct: 72 },
      { label: "Visual Studio", pct: 92 },
      { label: "Firebase", pct: 80 },
    ],
  },
];

const SkillsSection = () => (
  <SectionWrapper id="skills" title="// SKILL MATRIX">
    <div className="grid md:grid-cols-2 gap-6">
      {skillCategories.map((cat) => (
        <div key={cat.title} className="glass-card p-6 md:p-8">
          <h3 className="font-mono text-sm tracking-widest uppercase text-primary/80 mb-6">{cat.title}</h3>
          <div className="space-y-5">
            {cat.skills.map((skill, i) => (
              <NeonProgressBar key={skill.label} label={skill.label} percentage={skill.pct} delay={i * 0.1} />
            ))}
          </div>
        </div>
      ))}
    </div>
  </SectionWrapper>
);

export default SkillsSection;
