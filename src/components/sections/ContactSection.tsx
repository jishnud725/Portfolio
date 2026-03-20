import { useState } from "react";
import SectionWrapper from "@/components/SectionWrapper";
import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Globe, Send } from "lucide-react";

const contactLinks = [
  { icon: Mail, label: "Email", value: "jishnudas@email.com", href: "mailto:jishnudas@email.com" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/jishnudas", href: "#" },
  { icon: Github, label: "GitHub", value: "github.com/jishnudas", href: "#" },
  { icon: Globe, label: "Portfolio", value: "jishnudas.dev", href: "#" },
];

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <SectionWrapper id="contact" title="// OPEN CHANNEL">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Contact info */}
        <div className="glass-card p-6 md:p-8">
          <h3 className="font-mono text-sm tracking-widest uppercase text-primary/80 mb-6">Direct Links</h3>
          <div className="space-y-4">
            {contactLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-4 p-3 rounded-xl bg-muted/10 border border-muted/20 hover:border-primary/30 transition-colors group"
                >
                  <Icon className="w-5 h-5 text-primary/60 group-hover:text-primary transition-colors" />
                  <div>
                    <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">{link.label}</p>
                    <p className="text-sm text-foreground/80">{link.value}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Contact form */}
        <div className="glass-card p-6 md:p-8">
          <h3 className="font-mono text-sm tracking-widest uppercase text-primary/80 mb-6">Send Transmission</h3>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1 block">Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-muted/10 border border-muted/30 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
                placeholder="Your callsign"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1 block">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-muted/10 border border-muted/30 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
                placeholder="your@frequency.com"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1 block">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                className="w-full bg-muted/10 border border-muted/30 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors resize-none"
                placeholder="Transmit your message..."
              />
            </div>
            <Button variant="neonPrimary" size="lg" className="w-full gap-2">
              <Send className="w-4 h-4" /> Transmit
            </Button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-16 text-center">
        <p className="text-xs font-mono text-muted-foreground/50 tracking-widest">
          © 2026 M JISHNU DAS // ALL SYSTEMS OPERATIONAL
        </p>
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;
