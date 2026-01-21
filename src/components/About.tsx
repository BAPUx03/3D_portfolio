import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary/10 rounded-full blur-[100px]" />
      
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-medium text-sm tracking-widest uppercase mb-4 block">
              About Me
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Ayaan Verve
            </h2>
            <p className="text-xl text-muted-foreground mb-4">
              Creative Director & Founder
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              With over 5 years of experience crafting visual narratives for global brands, 
              content creators, and innovative startups, I blend artistic vision with strategic 
              thinking to create work that resonates.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My approach combines cinematic storytelling, meticulous attention to detail, 
              and deep understanding of brand psychology. Every frame, every transition, 
              every design element serves a purpose—to captivate, communicate, and convert.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From viral social media content to premium brand identities, I've collaborated 
              with clients across 15+ countries, consistently delivering work that exceeds 
              expectations and drives measurable results.
            </p>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              {[
                { number: '100+', label: 'Projects Completed' },
                { number: '50+', label: 'Global Clients' },
                { number: '5+', label: 'Years Experience' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                >
                  <div className="font-display text-3xl md:text-4xl font-bold gradient-text">
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
