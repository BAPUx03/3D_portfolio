import { motion } from 'framer-motion';
import { Smartphone, RotateCcw } from 'lucide-react';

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
  // Don't show on unsupported devices or when already enabled
  if (permission === 'unsupported') return null;

  if (permission === 'granted' && enabled) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40"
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
        className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40"
      >
        <div className="px-4 py-2 glass-card rounded-full text-sm text-muted-foreground">
          Gyroscope permission denied
        </div>
      </motion.div>
    );
  }

  // Show enable button
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onRequestPermission}
      className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-5 py-3 glass-card rounded-full text-sm font-medium hover:bg-white/10 transition-colors"
    >
      <Smartphone className="w-4 h-4 text-primary" />
      <span>Enable Gyroscope Navigation</span>
    </motion.button>
  );
};

export default GyroscopeButton;
