import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import profileImg from "@/assets/profile.jpg";

const ParticleField = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {Array.from({ length: 30 }).map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-1 rounded-full bg-primary/30"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
        }}
        animate={{
          opacity: [0.2, 0.8, 0.2],
          scale: [1, 1.5, 1],
        }}
        transition={{
          duration: 3 + Math.random() * 4,
          repeat: Infinity,
          delay: Math.random() * 3,
        }}
      />
    ))}
    {/* Ambient glow orbs */}
    <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[120px]" />
    <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-secondary/5 blur-[120px]" />
  </div>
);

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 lg:pl-32 overflow-hidden">
      <ParticleField />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="glass-card p-8 md:p-12 max-w-2xl w-full text-center relative z-10"
      >
        {/* Profile image */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mx-auto mb-8 relative w-32 h-32"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-secondary opacity-60 blur-lg animate-pulse-glow" />
          <img
            src={profileImg}
            alt="M Jishnu Das"
            className="relative w-32 h-32 rounded-full object-cover border-2 border-primary/40"
            loading="lazy"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-xs font-mono tracking-[0.3em] uppercase text-muted-foreground mb-4"
        >
          // COMMAND DECK INITIALIZED
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold tracking-tighter font-mono mb-4 text-foreground"
        >
          M JISHNU DAS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          className="text-sm md:text-base font-mono tracking-wider text-primary mb-6"
        >
          Unity Game Developer | XR Developer | Multiplayer Game Developer
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-muted-foreground leading-relaxed mb-8 max-w-lg mx-auto"
        >
          I build immersive games using Unity, C#, and modern multiplayer technologies — passionate about gameplay systems, XR experiences, and interactive environments.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button variant="neonPrimary" size="lg" onClick={() => scrollTo("projects")}>
            Initialize Project View
          </Button>
          <Button variant="neonGhost" size="lg">
            Download Schematics (CV)
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
