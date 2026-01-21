import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const tools = [
  { name: 'Premiere Pro', category: 'Video' },
  { name: 'After Effects', category: 'Motion' },
  { name: 'Photoshop', category: 'Design' },
  { name: 'Illustrator', category: 'Vector' },
  { name: 'DaVinci Resolve', category: 'Color' },
  { name: 'Figma', category: 'UI/UX' },
];

const Tools = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding relative overflow-hidden" ref={ref}>
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm tracking-widest uppercase mb-4 block">
            Tech Stack
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Tools & <span className="gradient-text">Software</span>
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group glass-card rounded-full px-8 py-4 flex items-center gap-4 transition-all duration-300 hover:border-primary/30 hover:scale-105"
            >
              <span className="text-xs text-primary uppercase tracking-wider">{tool.category}</span>
              <span className="w-px h-4 bg-border" />
              <span className="font-display font-semibold">{tool.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;
