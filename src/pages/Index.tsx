import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDimensionMode } from '@/hooks/useDimensionMode';

// 2D Components
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Tools from '@/components/Tools';
import Work from '@/components/Work';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

// 3D Components
import Hero3D from '@/components/3d/Hero3D';
import WorkGallery3D from '@/components/3d/WorkGallery3D';
import DimensionToggle from '@/components/DimensionToggle';

const Index = () => {
  const { is3DMode } = useDimensionMode();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />
      <DimensionToggle />
      
      <AnimatePresence mode="wait">
        {is3DMode ? (
          <motion.div
            key="3d-mode"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Hero3D />
            <WorkGallery3D onProjectSelect={setSelectedProject} />
            <About />
            <Skills />
            <Tools />
            <Process />
            <Testimonials />
            <Contact />
          </motion.div>
        ) : (
          <motion.div
            key="2d-mode"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Hero />
            <About />
            <Work />
            <Skills />
            <Tools />
            <Process />
            <Testimonials />
            <Contact />
          </motion.div>
        )}
      </AnimatePresence>
      
      <Footer />
    </main>
  );
};

export default Index;
