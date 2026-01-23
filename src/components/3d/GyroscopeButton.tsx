import { motion } from 'framer-motion';
import { Smartphone, RotateCcw } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

interface GyroscopeButtonProps {
  permission: 'granted' | 'denied' | 'prompt' | 'unsupported';
  enabled: boolean;
  onRequestPermission: () => void;
}

const GyroscopeButton = ({
  permission,
  enabled,
  onRequestPermission,
}: GyroscopeButtonProps) => {
  const isMobile = useIsMobile();
  
  // Only show on mobile/tablet devices
  if (!isMobile) return null;
  
  // Don't show on unsupported devices
  if (permission === 'unsupported') return null;

  if (permission === 'granted' && enabled) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 z-40"
      >
        <div className="flex items-center gap-2 px-4 py-2 glass-card rounded-full text-sm text-primary">
          <RotateCcw className="w-4 h-4 animate-spin" style={{ animationDuration: '3s' }} />
          <span>Gyroscope Active</span>
        </div>
      </motion.div>
    );
  }

  if (permission === 'denied') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 z-40"
      >
        <div className="px-4 py-2 glass-card rounded-full text-sm text-muted-foreground">
          Gyroscope permission denied
        </div>
      </motion.div>
    );
  }

  // Show enable button for 'prompt' state
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onRequestPermission}
      className="absolute bottom-20 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-5 py-3 bg-primary text-primary-foreground rounded-full text-sm font-medium shadow-lg"
      style={{ boxShadow: '0 0 20px rgba(0, 229, 255, 0.4)' }}
    >
      <Smartphone className="w-4 h-4" />
      <span>Enable Gyroscope</span>
    </motion.button>
  );
};

export default GyroscopeButton;
