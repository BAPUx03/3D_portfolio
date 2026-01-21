import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const CreativeCore = () => {
  const coreRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (coreRef.current) {
      coreRef.current.rotation.y = time * 0.2;
      coreRef.current.rotation.x = Math.sin(time * 0.3) * 0.1;
    }

    if (innerRef.current) {
      innerRef.current.rotation.y = -time * 0.3;
      innerRef.current.rotation.z = Math.cos(time * 0.2) * 0.2;
    }

    if (ringsRef.current) {
      ringsRef.current.rotation.z = time * 0.1;
      ringsRef.current.rotation.x = Math.sin(time * 0.15) * 0.2;
    }
  });

  // Holographic rings
  const rings = useMemo(() => {
    return [
      { radius: 3, opacity: 0.3, rotationX: 0 },
      { radius: 3.5, opacity: 0.2, rotationX: Math.PI / 4 },
      { radius: 4, opacity: 0.15, rotationX: Math.PI / 2 },
    ];
  }, []);

  return (
    <group>
      {/* Outer glow */}
      <mesh>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshBasicMaterial
          color="#00e5ff"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Main core */}
      <mesh ref={coreRef}>
        <Sphere args={[1.5, 64, 64]}>
          <MeshDistortMaterial
            color="#00e5ff"
            distort={0.3}
            speed={2}
            roughness={0}
            metalness={1}
            transparent
            opacity={0.7}
          />
        </Sphere>
      </mesh>

      {/* Inner energy core */}
      <mesh ref={innerRef}>
        <Sphere args={[0.8, 32, 32]}>
          <meshStandardMaterial
            color="#9966cc"
            emissive="#9966cc"
            emissiveIntensity={2}
            transparent
            opacity={0.9}
          />
        </Sphere>
      </mesh>

      {/* Orbital rings */}
      <group ref={ringsRef}>
        {rings.map((ring, i) => (
          <mesh key={i} rotation={[ring.rotationX, 0, 0]}>
            <torusGeometry args={[ring.radius, 0.02, 16, 100]} />
            <meshBasicMaterial
              color="#00e5ff"
              transparent
              opacity={ring.opacity}
            />
          </mesh>
        ))}
      </group>

      {/* Energy particles emanating from core */}
      <CoreParticles />
    </group>
  );
};

const CoreParticles = () => {
  const particlesRef = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const count = 200;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.5 + Math.random() * 3;

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      velocities[i * 3] = (Math.random() - 0.5) * 0.02;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }

    return { positions, velocities };
  }, []);

  useFrame((state) => {
    if (!particlesRef.current) return;
    
    const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < positions.length / 3; i++) {
      const time = state.clock.elapsedTime + i;
      
      // Spiral outward motion
      const distance = Math.sqrt(
        positions[i * 3] ** 2 +
        positions[i * 3 + 1] ** 2 +
        positions[i * 3 + 2] ** 2
      );

      if (distance > 5 || distance < 1.5) {
        // Reset particle
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = 1.5;
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);
      } else {
        positions[i * 3] += particles.velocities[i * 3] + Math.sin(time * 0.5) * 0.01;
        positions[i * 3 + 1] += particles.velocities[i * 3 + 1];
        positions[i * 3 + 2] += particles.velocities[i * 3 + 2] + Math.cos(time * 0.5) * 0.01;
      }
    }

    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={200}
          array={particles.positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00e5ff"
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export default CreativeCore;
