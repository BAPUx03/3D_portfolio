import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Search, Lightbulb, PenTool, Rocket, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Discover',
    description: 'Deep dive into your brand, goals, and target audience to understand the vision.',
  },
  {
    icon: Lightbulb,
    title: 'Concept',
    description: 'Develop creative concepts and strategic direction aligned with your objectives.',
  },
  {
    icon: PenTool,
    title: 'Design',
    description: 'Craft the visual elements with precision, creativity, and attention to detail.',
  },
  {
    icon: Rocket,
    title: 'Execute',
    description: 'Bring the vision to life with professional production and refinement.',
  },
  {
    icon: CheckCircle,
    title: 'Deliver',
    description: 'Final delivery with revisions, ensuring complete satisfaction.',
  },
];

const Process = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="section-padding relative overflow-hidden" ref={ref}>
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]" />
      
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm tracking-widest uppercase mb-4 block">
            Workflow
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Creative <span className="gradient-text">Process</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A streamlined approach that ensures quality, collaboration, and on-time delivery.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent hidden md:block" />

          <div className="grid md:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative text-center group"
              >
                <div className="relative z-10 mb-6 mx-auto">
                  <div className="w-16 h-16 rounded-2xl bg-card border border-border flex items-center justify-center mx-auto transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_hsla(185,100%,50%,0.2)]">
                    <step.icon className="w-7 h-7 text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
                    {index + 1}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
