import SectionWrapper from "@/components/SectionWrapper";
import NeonProgressBar from "@/components/NeonProgressBar";
import { Award, BookOpen } from "lucide-react";

const education = [
  { degree: "MSc Computer Science", school: "University of Technology", year: "2021 – 2023", details: "Game AI, Computer Graphics, Software Engineering" },
  { degree: "BSc Computer Science", school: "National Institute of Technology", year: "2018 – 2021", details: "Data Structures, Algorithms, Mathematics" },
];

const certifications = [
  "Unity Certified Developer",
  "Multiplayer Game Development – Udemy",
  "XR Development with Unity – Coursera",
  "C# Advanced Programming",
];

const languages = [
  { label: "English", pct: 90 },
  { label: "Malayalam", pct: 100 },
  { label: "Hindi", pct: 70 },
];

const EducationSection = () => (
  <SectionWrapper id="education" title="// KNOWLEDGE BASE">
    <div className="grid md:grid-cols-2 gap-6 mb-12">
      {/* Education */}
      <div className="glass-card p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <BookOpen className="w-5 h-5 text-primary" />
          <h3 className="font-mono text-sm tracking-widest uppercase text-primary/80">Education</h3>
        </div>
        <div className="space-y-6">
          {education.map((edu) => (
            <div key={edu.degree} className="border-l-2 border-primary/20 pl-4">
              <h4 className="font-mono text-foreground text-sm">{edu.degree}</h4>
              <p className="text-xs text-muted-foreground mt-1">{edu.school}</p>
              <p className="text-xs text-primary/60 font-mono mt-1">{edu.year}</p>
              <p className="text-xs text-muted-foreground mt-2">{edu.details}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div className="glass-card p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <Award className="w-5 h-5 text-primary" />
          <h3 className="font-mono text-sm tracking-widest uppercase text-primary/80">Certifications</h3>
        </div>
        <div className="space-y-3">
          {certifications.map((cert) => (
            <div key={cert} className="flex items-center gap-3 p-3 rounded-xl bg-muted/10 border border-muted/20">
              <span className="w-2 h-2 rounded-full bg-primary/60" />
              <span className="text-sm text-muted-foreground">{cert}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Languages */}
    <div className="glass-card p-6 md:p-8">
      <h3 className="font-mono text-sm tracking-widest uppercase text-primary/80 mb-6">Languages</h3>
      <div className="grid md:grid-cols-3 gap-6">
        {languages.map((lang, i) => (
          <NeonProgressBar key={lang.label} label={lang.label} percentage={lang.pct} delay={i * 0.1} />
        ))}
      </div>
    </div>
  </SectionWrapper>
);

export default EducationSection;
