import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Film, Palette, Sparkles, Image, Video, Wand2 } from 'lucide-react';

const skills = [
  {
    icon: Film,
    title: 'Video Editing',
    description: 'Cinematic, Reels, Ads, YouTube, Short-form content with seamless transitions and storytelling.',
  },
  {
    icon: Sparkles,
    title: 'Motion Graphics',
    description: 'Dynamic visual effects, animated logos, kinetic typography, and immersive motion design.',
  },
  {
    icon: Palette,
    title: 'Brand Identity',
    description: 'Complete brand systems including logos, color palettes, and visual guidelines.',
  },
  {
    icon: Image,
    title: 'Social Media Creatives',
    description: 'Scroll-stopping content designed for engagement across all platforms.',
  },
  {
    icon: Video,
    title: 'Thumbnail & Poster Design',
    description: 'Click-worthy thumbnails and cinematic posters that drive views.',
  },
  {
    icon: Wand2,
    title: 'Color Grading',
    description: 'Professional color correction and cinematic looks that elevate your content.',
  },
];

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding relative" ref={ref}>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]" />
      
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm tracking-widest uppercase mb-4 block">
            Expertise
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Skills & <span className="gradient-text">Capabilities</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group glass-card rounded-2xl p-8 transition-all duration-300 hover:border-primary/30 hover:shadow-[0_0_40px_hsla(185,100%,50%,0.1)]"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <skill.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">{skill.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{skill.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
