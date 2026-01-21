import { motion } from 'framer-motion';
import { Layers, Layers3 } from 'lucide-react';
import { useDimensionMode } from '@/hooks/useDimensionMode';

const DimensionToggle = () => {
  const { is3DMode, toggle3DMode } = useDimensionMode();

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.5 }}
      onClick={toggle3DMode}
      className="fixed bottom-8 right-8 z-50 flex items-center gap-3 px-4 py-3 glass-card rounded-full transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_hsla(185,100%,50%,0.2)] group"
    >
      <div className="relative w-12 h-6 bg-muted rounded-full">
        <motion.div
          className="absolute top-1 w-4 h-4 bg-primary rounded-full"
          animate={{ left: is3DMode ? '1.75rem' : '0.25rem' }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </div>
      
      <div className="flex items-center gap-2">
        {is3DMode ? (
          <>
            <Layers3 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">3D Spatial</span>
          </>
        ) : (
          <>
            <Layers className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">2D Focus</span>
          </>
        )}
      </div>
    </motion.button>
  );
};

export default DimensionToggle;
