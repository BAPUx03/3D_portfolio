import { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Stars, Float, PerspectiveCamera } from '@react-three/drei';
import Starfield from './Starfield';
import CreativeCore from './CreativeCore';
import ProjectOrb from './ProjectOrb';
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

interface ObservatoryProps {
  onProjectSelect?: (project: typeof projects[0] | null) => void;
}

const Observatory = ({ onProjectSelect }: ObservatoryProps) => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const handleProjectSelect = (index: number) => {
    if (selectedProject === index) {
      setSelectedProject(null);
      onProjectSelect?.(null);
    } else {
      setSelectedProject(index);
      onProjectSelect?.(projects[index]);
    }
  };

  return (
    <div className="w-full h-full">
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <PerspectiveCamera makeDefault position={[0, 3, 12]} fov={60} />
        
        {/* Lighting */}
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00e5ff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#9966cc" />
        <spotLight
          position={[0, 10, 0]}
          angle={0.5}
          penumbra={1}
          intensity={1}
          color="#00e5ff"
        />

        <Suspense fallback={null}>
          {/* Starfield background */}
          <Starfield count={3000} radius={60} />

          {/* Central creative core */}
          <Float speed={1} rotationIntensity={0.5} floatIntensity={0.5}>
            <CreativeCore />
          </Float>

          {/* Project orbs orbiting the core */}
          {projects.map((project, index) => (
            <ProjectOrb
              key={project.title}
              position={[0, 0, 0]}
              title={project.title}
              category={project.category}
              image={project.image}
              index={index}
              isSelected={selectedProject === index}
              onSelect={() => handleProjectSelect(index)}
              orbitRadius={6}
              orbitSpeed={0.1}
            />
          ))}

          {/* Environment */}
          <Environment preset="night" />
        </Suspense>

        {/* Controls */}
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={8}
          maxDistance={25}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 4}
          autoRotate
          autoRotateSpeed={0.3}
        />
      </Canvas>
    </div>
  );
};

export default Observatory;
