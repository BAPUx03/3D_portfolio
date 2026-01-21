import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import work1 from '@/assets/work-1.jpg';
import work2 from '@/assets/work-2.jpg';
import work3 from '@/assets/work-3.jpg';
import work4 from '@/assets/work-4.jpg';

const projects = [
  {
    title: 'Cinematic Brand Film',
    category: 'Video Editing',
    image: work1,
    description: 'A cinematic brand story for a luxury automotive brand.',
  },
  {
    title: 'Premium Brand Identity',
    category: 'Branding',
    image: work2,
    description: 'Complete visual identity for an emerging tech startup.',
  },
  {
    title: 'Social Media Campaign',
    category: 'Motion Graphics',
    image: work3,
    description: 'Viral social media content that generated 2M+ views.',
  },
  {
    title: 'Film Poster Series',
    category: 'Graphic Design',
    image: work4,
    description: 'Award-winning poster designs for independent films.',
  },
];

const Work = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="work" className="section-padding relative" ref={ref}>
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-primary/10 rounded-full blur-[120px]" />
      
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm tracking-widest uppercase mb-4 block">
            Portfolio
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Work</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A curated selection of projects that showcase my expertise in visual storytelling and design.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              {/* Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent transition-opacity duration-300 ${hoveredIndex === index ? 'opacity-100' : 'opacity-0 md:opacity-0'}`} />
              
              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <motion.div
                  initial={false}
                  animate={{ 
                    y: hoveredIndex === index ? 0 : 20,
                    opacity: hoveredIndex === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-primary text-sm font-medium tracking-wider uppercase mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="font-display text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                  <div className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all">
                    View Project <ArrowUpRight className="w-4 h-4" />
                  </div>
                </motion.div>
              </div>

              {/* Border Glow */}
              <div className={`absolute inset-0 rounded-2xl border transition-all duration-300 ${hoveredIndex === index ? 'border-primary/50 shadow-[0_0_30px_hsla(185,100%,50%,0.15)]' : 'border-transparent'}`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
