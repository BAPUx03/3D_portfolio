import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { Dialog, DialogContent, DialogClose } from '@/components/ui/dialog';

interface Project {
  title: string;
  category: string;
  image: string;
  description: string;
  color: string;
  video?: string;
  gallery?: string[];
  tags?: string[];
  year?: string;
  client?: string;
}

interface ProjectDetailModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectDetailModal = ({ project, isOpen, onClose }: ProjectDetailModalProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  if (!project) return null;

  // Generate mock gallery from the main image for demo
  const gallery = project.gallery || [project.image, project.image, project.image];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % gallery.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl w-[95vw] h-[90vh] p-0 bg-background/95 backdrop-blur-xl border-primary/20 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="h-full flex flex-col lg:flex-row"
        >
          {/* Visual Section */}
          <div className="relative flex-1 bg-black/50 flex items-center justify-center overflow-hidden">
            {/* Ambient glow background */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                background: `radial-gradient(ellipse at center, ${project.color}40 0%, transparent 70%)`,
              }}
            />

            {/* Main visual */}
            <AnimatePresence mode="wait">
              {isVideoPlaying ? (
                <motion.div
                  key="video"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative w-full h-full flex items-center justify-center"
                >
                  {/* Video placeholder - replace with actual video component */}
                  <div className="relative aspect-video w-full max-w-4xl bg-black/80 rounded-lg overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div
                          className="w-20 h-20 rounded-full flex items-center justify-center mb-4 mx-auto"
                          style={{ backgroundColor: `${project.color}30` }}
                        >
                          <Play className="w-10 h-10 text-white" fill="white" />
                        </div>
                        <p className="text-muted-foreground">Video playback area</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsVideoPlaying(false)}
                      className="absolute top-4 right-4 p-2 glass-card rounded-full hover:bg-white/20 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={`image-${currentImageIndex}`}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-full flex items-center justify-center p-8"
                >
                  <img
                    src={gallery[currentImageIndex]}
                    alt={project.title}
                    className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                    style={{
                      boxShadow: `0 25px 50px -12px ${project.color}40`,
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Gallery navigation */}
            {!isVideoPlaying && gallery.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 glass-card rounded-full hover:bg-white/20 transition-all hover:scale-110"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 glass-card rounded-full hover:bg-white/20 transition-all hover:scale-110"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Dots indicator */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                  {gallery.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentImageIndex
                          ? 'w-6 bg-white'
                          : 'bg-white/30 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}

            {/* Video play button overlay */}
            {!isVideoPlaying && (
              <button
                onClick={() => setIsVideoPlaying(true)}
                className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 glass-card rounded-full hover:bg-white/20 transition-all group"
              >
                <Play className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">Watch Video</span>
              </button>
            )}
          </div>

          {/* Info Section */}
          <div className="w-full lg:w-[400px] p-8 flex flex-col overflow-y-auto">
            {/* Category badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-3 mb-4"
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: project.color }}
              />
              <span
                className="text-xs uppercase tracking-widest font-medium"
                style={{ color: project.color }}
              >
                {project.category}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-display text-3xl lg:text-4xl font-bold mb-6"
            >
              {project.title}
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-muted-foreground leading-relaxed mb-8"
            >
              {project.description}
            </motion.p>

            {/* Extended description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-4 mb-8"
            >
              <h3 className="text-sm uppercase tracking-widest text-muted-foreground font-medium">
                Project Details
              </h3>
              <p className="text-sm text-muted-foreground/80 leading-relaxed">
                This project showcases a unique blend of creative vision and technical execution,
                crafted with meticulous attention to detail. The result is a piece that resonates
                with its audience and achieves its intended impact.
              </p>
            </motion.div>

            {/* Tools used */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-8"
            >
              <h3 className="text-sm uppercase tracking-widest text-muted-foreground font-medium mb-3">
                Tools Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {(project.tags || ['Adobe Premiere', 'After Effects', 'Photoshop']).map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 text-xs glass-card rounded-full"
                    style={{ borderColor: `${project.color}50` }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Client & Year */}
            {(project.client || project.year) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="mb-8 flex gap-6"
              >
                {project.client && (
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Client</h4>
                    <p className="text-sm font-medium">{project.client}</p>
                  </div>
                )}
                {project.year && (
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Year</h4>
                    <p className="text-sm font-medium">{project.year}</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* Spacer */}
            <div className="flex-1" />

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col gap-3"
            >
              <button
                className="w-full py-3 px-6 rounded-full font-medium transition-all flex items-center justify-center gap-2 hover:scale-[1.02]"
                style={{
                  backgroundColor: project.color,
                  color: '#000',
                }}
              >
                <ExternalLink className="w-4 h-4" />
                View Live Project
              </button>
              <button
                onClick={onClose}
                className="w-full py-3 px-6 glass-card rounded-full font-medium hover:bg-white/10 transition-all"
              >
                Close
              </button>
            </motion.div>
          </div>

          {/* Close button */}
          <DialogClose className="absolute top-4 right-4 p-2 glass-card rounded-full hover:bg-white/20 transition-colors z-50">
            <X className="w-5 h-5" />
          </DialogClose>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDetailModal;
