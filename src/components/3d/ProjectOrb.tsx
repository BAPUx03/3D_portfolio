import { useRef, useState, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Text, useTexture, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface ProjectOrbProps {
  position: [number, number, number];
  title: string;
  category: string;
  image: string;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  orbitRadius: number;
  orbitSpeed: number;
}

const ProjectOrb = ({
  position,
  title,
  category,
  image,
  index,
  isSelected,
  onSelect,
  orbitRadius,
  orbitSpeed,
}: ProjectOrbProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const { camera } = useThree();

  // Load texture
  const texture = useTexture(image);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;

  // Calculate orbit position
  const currentPosition = useMemo(() => new THREE.Vector3(...position), [position]);

  useFrame((state) => {
    if (!meshRef.current) return;

    // Orbital motion
    const time = state.clock.elapsedTime * orbitSpeed;
    const angle = (index * Math.PI * 0.5) + time;
    
    meshRef.current.position.x = Math.cos(angle) * orbitRadius;
    meshRef.current.position.z = Math.sin(angle) * orbitRadius;
    meshRef.current.position.y = Math.sin(time * 0.5 + index) * 0.5;

    // Gentle rotation
    meshRef.current.rotation.y += 0.005;

    // Update glow position
    if (glowRef.current) {
      glowRef.current.position.copy(meshRef.current.position);
    }

    // Scale on hover/select
    const targetScale = isSelected ? 1.8 : hovered ? 1.3 : 1;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.1
    );
  });

  // Category to color mapping
  const categoryColors: Record<string, string> = {
    'Video Editing': '#00e5ff',
    'Branding': '#9966cc',
    'Motion Graphics': '#00ffcc',
    'Graphic Design': '#ff66cc',
  };

  const orbColor = categoryColors[category] || '#00e5ff';

  return (
    <group>
      {/* Glow effect */}
      <mesh ref={glowRef} position={position}>
        <sphereGeometry args={[1.4, 32, 32]} />
        <meshBasicMaterial
          color={orbColor}
          transparent
          opacity={hovered || isSelected ? 0.15 : 0.05}
        />
      </mesh>

      {/* Main orb */}
      <mesh
        ref={meshRef}
        position={position}
        onClick={onSelect}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          map={texture}
          distort={hovered ? 0.2 : 0.1}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Title text (appears on hover) */}
      {(hovered || isSelected) && (
        <Text
          position={[
            meshRef.current?.position.x || position[0],
            (meshRef.current?.position.y || position[1]) + 2,
            meshRef.current?.position.z || position[2],
          ]}
          fontSize={0.3}
          color="#ffffff"
          anchorX="center"
          anchorY="bottom"
          font="/fonts/space-grotesk.woff"
        >
          {title}
          <meshBasicMaterial transparent opacity={0.9} />
        </Text>
      )}

      {/* Category badge */}
      {(hovered || isSelected) && (
        <Text
          position={[
            meshRef.current?.position.x || position[0],
            (meshRef.current?.position.y || position[1]) + 1.6,
            meshRef.current?.position.z || position[2],
          ]}
          fontSize={0.15}
          color={orbColor}
          anchorX="center"
          anchorY="bottom"
        >
          {category.toUpperCase()}
        </Text>
      )}

      {/* Particle ring around orb */}
      <OrbParticles
        position={meshRef.current?.position || new THREE.Vector3(...position)}
        color={orbColor}
        active={hovered || isSelected}
      />
    </group>
  );
};

// Particle ring component
const OrbParticles = ({
  position,
  color,
  active,
}: {
  position: THREE.Vector3;
  color: string;
  active: boolean;
}) => {
  const particlesRef = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const count = 50;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 1.5;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.3;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }

    return positions;
  }, []);

  useFrame((state) => {
    if (!particlesRef.current) return;
    particlesRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    particlesRef.current.position.copy(position);
  });

  if (!active) return null;

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={50}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color={color}
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export default ProjectOrb;
