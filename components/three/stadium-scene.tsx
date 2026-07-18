'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function StadiumCore() {
  const ring = useRef<THREE.Mesh>(null);
  const ball = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ring.current) ring.current.rotation.z = state.clock.elapsedTime * 0.25;
    if (ball.current) {
      ball.current.position.x = Math.sin(state.clock.elapsedTime * 1.5) * 2.8;
      ball.current.position.y = Math.cos(state.clock.elapsedTime * 1.2) * 0.7 + 1.4;
    }
  });

  return (
    <group>
      <ambientLight intensity={1.4} />
      <pointLight position={[5, 5, 5]} intensity={80} color="#6ee7ff" />
      <pointLight position={[-4, 3, 2]} intensity={50} color="#8b5cf6" />
      <Float speed={2.4} rotationIntensity={0.3} floatIntensity={1.2}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[4.2, 4.9, 0.9, 64, 1, true]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.15} emissive="#06131f" emissiveIntensity={0.6} />
        </mesh>
        <mesh position={[0, -0.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[3.2, 48]} />
          <meshStandardMaterial color="#16a34a" emissive="#14532d" emissiveIntensity={0.8} />
        </mesh>
        <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[4.6, 0.09, 24, 100]} />
          <meshStandardMaterial color="#6ee7ff" emissive="#67e8f9" emissiveIntensity={2.4} />
        </mesh>
        <mesh ref={ball} position={[0, 1.5, 0]}>
          <sphereGeometry args={[0.34, 32, 32]} />
          <meshStandardMaterial color="white" emissive="#dbeafe" emissiveIntensity={0.5} />
        </mesh>
      </Float>
      <Sparkles count={100} scale={[10, 4, 10]} size={2.6} speed={0.6} color="#67e8f9" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.65} minPolarAngle={Math.PI / 3.2} maxPolarAngle={Math.PI / 2.1} />
    </group>
  );
}

export function StadiumScene() {
  return (
    <div className="h-[360px] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-500/10 via-slate-900 to-violet-500/10 shadow-glow md:h-[520px]">
      <Canvas camera={{ position: [0, 2.2, 8], fov: 42 }}>
        <color attach="background" args={['#050816']} />
        <fog attach="fog" args={['#050816', 8, 16]} />
        <StadiumCore />
      </Canvas>
    </div>
  );
}
