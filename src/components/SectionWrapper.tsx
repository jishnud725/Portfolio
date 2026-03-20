import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionWrapperProps {
  id: string;
  title?: string;
  children: ReactNode;
  className?: string;
}

const SectionWrapper = ({ id, title, children, className = "" }: SectionWrapperProps) => (
  <section id={id} className={`min-h-screen py-24 px-6 lg:pl-32 ${className}`}>
    <div className="max-w-7xl mx-auto">
      {title && (
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="section-heading mb-12"
        >
          {title}
        </motion.h2>
      )}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {children}
      </motion.div>
    </div>
  </section>
);

export default SectionWrapper;
