import { motion } from "framer-motion";
import { Home, User, Zap, Briefcase, GraduationCap, Mail, Gamepad2 } from "lucide-react";
import { useState, useEffect } from "react";

const navItems = [
  { id: "hero", icon: Home, label: "Home" },
  { id: "about", icon: User, label: "About" },
  { id: "skills", icon: Zap, label: "Skills" },
  { id: "projects", icon: Gamepad2, label: "Projects" },
  { id: "experience", icon: Briefcase, label: "Experience" },
  { id: "education", icon: GraduationCap, label: "Education" },
  { id: "contact", icon: Mail, label: "Contact" },
];

const FloatingNav = () => {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top) };
      });
      const closest = sections.reduce((a, b) => (a.top < b.top ? a : b));
      setActive(closest.id);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Desktop floating sidebar */}
      <nav className="hidden lg:flex fixed left-6 top-1/2 -translate-y-1/2 z-50 flex-col gap-1 p-3 glass-card rounded-[2rem] w-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <motion.button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="relative group flex items-center justify-center w-10 h-10 rounded-2xl transition-colors duration-300"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-2xl bg-primary/10 border border-primary/30"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <Icon
                className={`w-5 h-5 relative z-10 transition-all duration-300 ${
                  isActive ? "text-primary neon-glow" : "text-muted-foreground group-hover:text-primary"
                }`}
              />
              {/* Tooltip */}
              <span className="absolute left-14 px-3 py-1.5 text-xs font-mono tracking-wider uppercase rounded-xl glass-card opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap text-primary">
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </nav>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-4 left-4 right-4 z-50 glass-card rounded-2xl flex items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <motion.button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="relative flex items-center justify-center w-10 h-10 rounded-xl"
              whileTap={{ scale: 0.9 }}
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-active"
                  className="absolute inset-0 rounded-xl bg-primary/10 border border-primary/30"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <Icon
                className={`w-4 h-4 relative z-10 ${
                  isActive ? "text-primary neon-glow" : "text-muted-foreground"
                }`}
              />
            </motion.button>
          );
        })}
      </nav>
    </>
  );
};

export default FloatingNav;
