import { useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, PerspectiveCamera } from '@react-three/drei';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import Starfield from './Starfield';
import CreativeCore from './CreativeCore';
import GyroscopeCamera from './GyroscopeCamera';
import ProjectDetailModal from './ProjectDetailModal';
import GyroscopeButton from './GyroscopeButton';
import { useGyroscope } from '@/hooks/useGyroscope';
import { projects, categories, getCategoryLabel, getCategoryColor, Project } from '@/data/projects';

interface SimpleProjectOrbProps {
  position: [number, number, number];
  project: Project;
  index: number;
  totalCount: number;
  isSelected: boolean;
  isHovered: boolean;
  onHover: (hover: boolean) => void;
  onClick: () => void;
}

const SimpleProjectOrb = ({
  position,
  project,
  index,
  totalCount,
  isSelected,
  isHovered,
  onHover,
  onClick,
}: SimpleProjectOrbProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const color = getCategoryColor(project.category);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Orbital motion - distribute evenly around center
    const time = state.clock.elapsedTime * 0.1;
    const baseAngle = (index / totalCount) * Math.PI * 2;
    const angle = baseAngle + time;
    
    // Vary orbit radius based on index for layered effect
    const orbitRadius = 4.5 + (index % 3) * 1.5;
    const verticalOffset = Math.sin(index * 0.8) * 1.5;
    
    meshRef.current.position.x = Math.cos(angle) * orbitRadius;
    meshRef.current.position.z = Math.sin(angle) * orbitRadius;
    meshRef.current.position.y = verticalOffset + Math.sin(time * 0.8 + index * 0.5) * 0.5;
    
    // Self rotation
    meshRef.current.rotation.y += 0.008;
    meshRef.current.rotation.x += 0.004;
    
    // Update glow position
    if (glowRef.current) {
      glowRef.current.position.copy(meshRef.current.position);
    }
    
    // Scale animation
    const targetScale = isSelected ? 1.5 : isHovered ? 1.25 : 0.9;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.1
    );
  });

  return (
    <group>
      {/* Glow sphere */}
      <mesh ref={glowRef} position={position}>
        <sphereGeometry args={[1.2, 16, 16]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={isHovered || isSelected ? 0.25 : 0.08}
        />
      </mesh>
      
      {/* Main orb */}
      <mesh
        ref={meshRef}
        position={position}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          onHover(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <icosahedronGeometry args={[0.8, 1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isHovered || isSelected ? 0.6 : 0.25}
          roughness={0.3}
          metalness={0.8}
          wireframe={!isSelected}
        />
      </mesh>
      
      {/* Particle ring */}
      {(isHovered || isSelected) && (
        <OrbRing
          position={meshRef.current?.position || new THREE.Vector3(...position)}
          color={color}
        />
      )}
    </group>
  );
};

const OrbRing = ({ position, color }: { position: THREE.Vector3; color: string }) => {
  const ringRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const count = 60;
    const positions = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 1.3;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    
    return positions;
  }, []);
  
  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.position.copy(position);
    ringRef.current.rotation.y = state.clock.elapsedTime * 2;
    ringRef.current.rotation.x = Math.PI / 4;
  });
  
  return (
    <points ref={ringRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={60}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color={color}
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

interface WorkGallery3DProps {
  onProjectSelect?: (project: Project | null) => void;
}

const WorkGallery3D = ({ onProjectSelect }: WorkGallery3DProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  
  // Gyroscope hook for mobile navigation
  const gyroscope = useGyroscope();

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  const handleProjectClick = (index: number) => {
    if (selectedIndex === index) {
      // Open detail modal on second click
      setIsModalOpen(true);
    } else {
      setSelectedIndex(index);
      onProjectSelect?.(filteredProjects[index]);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const selectedProject = selectedIndex !== null ? filteredProjects[selectedIndex] : null;

  return (
    <section id="work" className="relative min-h-screen bg-background py-20">
      {/* Section header */}
      <div className="container mx-auto px-6 mb-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-primary font-medium text-sm tracking-widest uppercase mb-4 block">
            The Observatory
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-4">
            See My <span className="gradient-text">Work</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Navigate through orbiting project portals. Click to select, click again for full details.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mt-8"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setActiveCategory(category.id);
                setSelectedIndex(null);
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'text-background shadow-lg'
                  : 'glass-card hover:bg-white/10 text-muted-foreground hover:text-foreground'
              }`}
              style={activeCategory === category.id ? { 
                backgroundColor: category.color,
                boxShadow: `0 0 20px ${category.color}40`
              } : {}}
            >
              {category.label}
            </button>
          ))}
        </motion.div>
      </div>

      {/* 3D Canvas */}
      <div className="h-[65vh] relative">
        <Canvas
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <PerspectiveCamera makeDefault position={[0, 3, 12]} fov={55} />
          
          {/* Gyroscope-based camera control for mobile */}
          <GyroscopeCamera
            normalizedX={gyroscope.normalizedX}
            normalizedY={gyroscope.normalizedY}
            enabled={gyroscope.enabled}
            intensity={0.6}
          />
          
          <ambientLight intensity={0.2} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00e5ff" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#9966cc" />
          <pointLight position={[0, 5, 0]} intensity={0.3} color="#00ffcc" />

          <Suspense fallback={null}>
            <Starfield count={2500} radius={55} />
            
            <Float speed={0.8} rotationIntensity={0.3} floatIntensity={0.3}>
              <CreativeCore />
            </Float>

            {filteredProjects.map((project, index) => (
              <SimpleProjectOrb
                key={project.id}
                position={[0, 0, 0]}
                project={project}
                index={index}
                totalCount={filteredProjects.length}
                isSelected={selectedIndex === index}
                isHovered={hoveredIndex === index}
                onHover={(hover) => setHoveredIndex(hover ? index : null)}
                onClick={() => handleProjectClick(index)}
              />
            ))}
          </Suspense>

          <OrbitControls
            enableZoom={true}
            enablePan={false}
            minDistance={7}
            maxDistance={22}
            maxPolarAngle={Math.PI / 1.6}
            minPolarAngle={Math.PI / 5}
            autoRotate={!gyroscope.enabled}
            autoRotateSpeed={0.15}
          />
        </Canvas>

        {/* Gyroscope enable button (mobile only) */}
        <GyroscopeButton
          permission={gyroscope.permission}
          enabled={gyroscope.enabled}
          onRequestPermission={gyroscope.requestPermission}
        />

        {/* Project count indicator */}
        <div className="absolute bottom-4 left-4 glass-card rounded-full px-4 py-2 text-sm text-muted-foreground">
          {filteredProjects.length} Projects
        </div>

        {/* Project preview card */}
        <AnimatePresence>
          {selectedIndex !== null && !isModalOpen && (
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-72 md:w-80 glass-card rounded-2xl p-6 z-20"
            >
              {/* Color indicator */}
              <div
                className="w-4 h-4 rounded-full mb-4"
                style={{ 
                  backgroundColor: getCategoryColor(filteredProjects[selectedIndex].category),
                  boxShadow: `0 0 15px ${getCategoryColor(filteredProjects[selectedIndex].category)}60`
                }}
              />
              
              {/* Category & Year */}
              <div className="flex items-center gap-2 mb-2">
                <span 
                  className="text-xs uppercase tracking-widest font-medium"
                  style={{ color: getCategoryColor(filteredProjects[selectedIndex].category) }}
                >
                  {getCategoryLabel(filteredProjects[selectedIndex].category)}
                </span>
                <span className="text-muted-foreground text-xs">•</span>
                <span className="text-muted-foreground text-xs">
                  {filteredProjects[selectedIndex].year}
                </span>
              </div>
              
              {/* Title */}
              <h3 className="font-display text-2xl font-bold mb-3">
                {filteredProjects[selectedIndex].title}
              </h3>
              
              {/* Description */}
              <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                {filteredProjects[selectedIndex].description}
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {filteredProjects[selectedIndex].tags.slice(0, 3).map((tag) => (
                  <span 
                    key={tag} 
                    className="px-2 py-1 text-xs rounded-md bg-white/10 text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              {/* Action Button */}
              <button 
                onClick={() => setIsModalOpen(true)}
                className="w-full py-3 rounded-full text-sm font-medium transition-all hover:scale-[1.02]"
                style={{ 
                  backgroundColor: getCategoryColor(filteredProjects[selectedIndex].category),
                  color: '#000'
                }}
              >
                View Full Project
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Legend */}
      <div className="container mx-auto px-6 mt-8">
        <div className="flex flex-wrap justify-center gap-6">
          {categories.filter(c => c.id !== 'all').map((category) => (
            <div 
              key={category.id} 
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: category.color }}
              />
              {category.label}
            </div>
          ))}
        </div>
      </div>

      {/* Full-screen project detail modal */}
      <ProjectDetailModal
        project={selectedProject ? {
          ...selectedProject,
          color: getCategoryColor(selectedProject.category),
          category: getCategoryLabel(selectedProject.category),
        } : null}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
};

export default WorkGallery3D;
