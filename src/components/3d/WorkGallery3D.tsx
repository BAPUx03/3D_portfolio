import { useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, PerspectiveCamera } from '@react-three/drei';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import Starfield from './Starfield';
import CreativeCore from './CreativeCore';
import GyroscopeCamera from './GyroscopeCamera';
import ProjectDetailModal from './ProjectDetailModal';
import GyroscopeButton from './GyroscopeButton';
import { useGyroscope } from '@/hooks/useGyroscope';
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
    color: '#00e5ff',
  },
  {
    title: 'Premium Brand Identity',
    category: 'Branding',
    image: work2,
    description: 'Complete visual identity for an emerging tech startup.',
    color: '#9966cc',
  },
  {
    title: 'Social Media Campaign',
    category: 'Motion Graphics',
    image: work3,
    description: 'Viral social media content that generated 2M+ views.',
    color: '#00ffcc',
  },
  {
    title: 'Film Poster Series',
    category: 'Graphic Design',
    image: work4,
    description: 'Award-winning poster designs for independent films.',
    color: '#ff66cc',
  },
];

interface SimpleProjectOrbProps {
  position: [number, number, number];
  project: typeof projects[0];
  index: number;
  isSelected: boolean;
  isHovered: boolean;
  onHover: (hover: boolean) => void;
  onClick: () => void;
}

const SimpleProjectOrb = ({
  position,
  project,
  index,
  isSelected,
  isHovered,
  onHover,
  onClick,
}: SimpleProjectOrbProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Orbital motion around center
    const time = state.clock.elapsedTime * 0.15;
    const angle = (index * Math.PI * 0.5) + time;
    const orbitRadius = 5;
    
    meshRef.current.position.x = Math.cos(angle) * orbitRadius;
    meshRef.current.position.z = Math.sin(angle) * orbitRadius;
    meshRef.current.position.y = Math.sin(time * 0.8 + index * 0.5) * 0.8;
    
    // Self rotation
    meshRef.current.rotation.y += 0.01;
    meshRef.current.rotation.x += 0.005;
    
    // Update glow position
    if (glowRef.current) {
      glowRef.current.position.copy(meshRef.current.position);
    }
    
    // Scale animation
    const targetScale = isSelected ? 1.6 : isHovered ? 1.3 : 1;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.1
    );
  });

  return (
    <group>
      {/* Glow sphere */}
      <mesh ref={glowRef} position={position}>
        <sphereGeometry args={[1.3, 16, 16]} />
        <meshBasicMaterial
          color={project.color}
          transparent
          opacity={isHovered || isSelected ? 0.2 : 0.08}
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
        <icosahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial
          color={project.color}
          emissive={project.color}
          emissiveIntensity={isHovered || isSelected ? 0.5 : 0.2}
          roughness={0.3}
          metalness={0.8}
          wireframe={!isSelected}
        />
      </mesh>
      
      {/* Particle ring */}
      {(isHovered || isSelected) && (
        <OrbRing
          position={meshRef.current?.position || new THREE.Vector3(...position)}
          color={project.color}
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
      const radius = 1.4;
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
        size={0.06}
        color={color}
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

interface WorkGallery3DProps {
  onProjectSelect?: (project: typeof projects[0] | null) => void;
}

const WorkGallery3D = ({ onProjectSelect }: WorkGallery3DProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Gyroscope hook for mobile navigation
  const gyroscope = useGyroscope();

  const handleProjectClick = (index: number) => {
    if (selectedIndex === index) {
      // Open detail modal on second click
      setIsModalOpen(true);
    } else {
      setSelectedIndex(index);
      onProjectSelect?.(projects[index]);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const selectedProject = selectedIndex !== null ? projects[selectedIndex] : null;

  return (
    <section id="work" className="relative min-h-screen bg-background py-20">
      {/* Section header */}
      <div className="container mx-auto px-6 mb-8 relative z-10">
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
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Navigate the <span className="gradient-text">Creative Space</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Interact with orbiting project portals. Click to explore, click again for details.
          </p>
        </motion.div>
      </div>

      {/* 3D Canvas */}
      <div className="h-[70vh] relative">
        <Canvas
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <PerspectiveCamera makeDefault position={[0, 4, 14]} fov={50} />
          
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

          <Suspense fallback={null}>
            <Starfield count={2000} radius={50} />
            
            <Float speed={0.8} rotationIntensity={0.3} floatIntensity={0.3}>
              <CreativeCore />
            </Float>

            {projects.map((project, index) => (
              <SimpleProjectOrb
                key={project.title}
                position={[0, 0, 0]}
                project={project}
                index={index}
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
            minDistance={8}
            maxDistance={20}
            maxPolarAngle={Math.PI / 1.8}
            minPolarAngle={Math.PI / 4}
            autoRotate={!gyroscope.enabled}
            autoRotateSpeed={0.2}
          />
        </Canvas>

        {/* Gyroscope enable button (mobile only) */}
        <GyroscopeButton
          permission={gyroscope.permission}
          enabled={gyroscope.enabled}
          onRequestPermission={gyroscope.requestPermission}
        />

        {/* Project preview card */}
        {selectedIndex !== null && !isModalOpen && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-72 md:w-80 glass-card rounded-2xl p-6 z-20"
          >
            <div
              className="w-3 h-3 rounded-full mb-4"
              style={{ backgroundColor: projects[selectedIndex].color }}
            />
            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              {projects[selectedIndex].category}
            </span>
            <h3 className="font-display text-2xl font-bold mt-2 mb-3">
              {projects[selectedIndex].title}
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              {projects[selectedIndex].description}
            </p>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium hover:bg-primary/30 transition-colors"
            >
              View Full Project
            </button>
          </motion.div>
        )}
      </div>

      {/* Legend */}
      <div className="container mx-auto px-6 mt-8">
        <div className="flex flex-wrap justify-center gap-6">
          {projects.map((project) => (
            <div key={project.title} className="flex items-center gap-2 text-sm text-muted-foreground">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: project.color }}
              />
              {project.category}
            </div>
          ))}
        </div>
      </div>

      {/* Full-screen project detail modal */}
      <ProjectDetailModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
};

export default WorkGallery3D;
