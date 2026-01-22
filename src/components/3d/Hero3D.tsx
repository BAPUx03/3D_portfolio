import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import GyroscopeCamera from './GyroscopeCamera';
import { useGyroscope } from '@/hooks/useGyroscope';

// Animated particles that float around
const FloatingParticles = () => {
  const particlesRef = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const count = 500;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

      // Random cyan to violet
      const t = Math.random();
      colors[i * 3] = THREE.MathUtils.lerp(0, 0.6, t);
      colors[i * 3 + 1] = THREE.MathUtils.lerp(0.9, 0.4, t);
      colors[i * 3 + 2] = THREE.MathUtils.lerp(1, 0.8, t);

      sizes[i] = Math.random() * 0.1 + 0.02;
    }

    return { positions, colors, sizes };
  }, []);

  useFrame((state) => {
    if (!particlesRef.current) return;
    particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    
    const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < positions.length / 3; i++) {
      positions[i * 3 + 1] += Math.sin(state.clock.elapsedTime + i * 0.1) * 0.002;
    }
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={500}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={500}
          array={particles.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
};

// Central portal orb
const PortalOrb = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.2;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <group>
        {/* Outer glow */}
        <mesh>
          <sphereGeometry args={[2.5, 32, 32]} />
          <meshBasicMaterial
            color="#00e5ff"
            transparent
            opacity={0.08}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Main portal */}
        <mesh ref={meshRef}>
          <Sphere args={[1.8, 64, 64]}>
            <MeshDistortMaterial
              color="#00e5ff"
              distort={0.4}
              speed={3}
              roughness={0.1}
              metalness={0.9}
              transparent
              opacity={0.6}
            />
          </Sphere>
        </mesh>

        {/* Inner core */}
        <mesh>
          <Sphere args={[0.9, 32, 32]}>
            <meshStandardMaterial
              color="#9966cc"
              emissive="#9966cc"
              emissiveIntensity={3}
              transparent
              opacity={0.9}
            />
          </Sphere>
        </mesh>

        {/* Orbital rings */}
        {[0, Math.PI / 3, -Math.PI / 3].map((rotation, i) => (
          <mesh key={i} rotation={[rotation, 0, Math.PI / 6 * i]}>
            <torusGeometry args={[2.5, 0.015, 16, 100]} />
            <meshBasicMaterial color="#00e5ff" transparent opacity={0.4 - i * 0.1} />
          </mesh>
        ))}
      </group>
    </Float>
  );
};

// Grid background
const InfiniteGrid = () => {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    if (!gridRef.current) return;
    gridRef.current.position.z = (state.clock.elapsedTime * 0.5) % 2;
  });

  return (
    <gridHelper
      ref={gridRef}
      args={[100, 50, '#00e5ff', '#00e5ff']}
      position={[0, -8, 0]}
      rotation={[0, 0, 0]}
    >
      <meshBasicMaterial color="#00e5ff" transparent opacity={0.08} />
    </gridHelper>
  );
};

interface HeroAperture3DProps {
  gyroscope: ReturnType<typeof useGyroscope>;
}

const HeroAperture3D = ({ gyroscope }: HeroAperture3DProps) => {
  return (
    <div className="absolute inset-0">
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={60} />
        
        {/* Gyroscope camera for mobile */}
        <GyroscopeCamera
          normalizedX={gyroscope.normalizedX}
          normalizedY={gyroscope.normalizedY}
          enabled={gyroscope.enabled}
          intensity={0.4}
        />
        
        <ambientLight intensity={0.15} />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#00e5ff" />
        <pointLight position={[-10, -10, 5]} intensity={0.4} color="#9966cc" />

        <Suspense fallback={null}>
          <FloatingParticles />
          <PortalOrb />
          <InfiniteGrid />
        </Suspense>
      </Canvas>
    </div>
  );
};

// Main Hero component with 3D background
const Hero3D = () => {
  const gyroscope = useGyroscope();
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* 3D Background */}
      <HeroAperture3D gyroscope={gyroscope} />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-background/50 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full text-sm text-muted-foreground">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            Entering Creative Dimension
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 max-w-5xl mx-auto"
        >
          <span className="block text-foreground drop-shadow-[0_0_30px_rgba(0,229,255,0.3)]">PRUTHVIRAJ</span>
          <span className="gradient-text drop-shadow-[0_0_40px_rgba(0,229,255,0.5)]">NEXUS DIMENSIONS</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
        >
          Step into a spatial portfolio where creativity exists as tangible,
          interactive entities in a digital universe.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="text-sm text-primary/80"
        >
          Designing Motion. Defining Impact.
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-muted-foreground uppercase tracking-widest">
              Explore
            </span>
            <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-3 bg-primary rounded-full mt-2"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero3D;
