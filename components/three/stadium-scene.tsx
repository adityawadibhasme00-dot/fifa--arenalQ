'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import { useEffect, useRef, useState } from 'react';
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
      <pointLight position={[5, 5, 5]} intensity={80} color="#FF7038" />
      <pointLight position={[-4, 3, 2]} intensity={50} color="#EAAA00" />
      <Float speed={2.4} rotationIntensity={0.3} floatIntensity={1.2}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[4.2, 4.9, 0.9, 64, 1, true]} />
          <meshStandardMaterial color="#141210" metalness={0.8} roughness={0.15} emissive="#3D1100" emissiveIntensity={0.6} />
        </mesh>
        <mesh position={[0, -0.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[3.2, 48]} />
          <meshStandardMaterial color="#8A7F6E" emissive="#141210" emissiveIntensity={0.8} />
        </mesh>
        <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[4.6, 0.09, 24, 100]} />
          <meshStandardMaterial color="#FF7038" emissive="#FF7038" emissiveIntensity={2.4} />
        </mesh>
        <mesh ref={ball} position={[0, 1.5, 0]}>
          <sphereGeometry args={[0.34, 32, 32]} />
          <meshStandardMaterial color="white" emissive="#FFE4D1" emissiveIntensity={0.5} />
        </mesh>
      </Float>
      <Sparkles count={100} scale={[10, 4, 10]} size={2.6} speed={0.6} color="#FF7038" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.65} minPolarAngle={Math.PI / 3.2} maxPolarAngle={Math.PI / 2.1} />
    </group>
  );
}

function FrameTicker() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frames = 0;
    // Interval driver so the counter advances even where rAF is throttled.
    const timer = setInterval(() => {
      frames += 3;
      el.textContent = `FRAME ${String(frames).padStart(4, '0')}`;
    }, 100);
    return () => clearInterval(timer);
  }, []);
  return (
    <span ref={ref} id="scene-frame-counter" className="absolute bottom-3 left-3 border border-white/15 bg-black/60 px-2 py-1 font-mono text-[11px] tracking-[0.2em] text-[#FF8A5C]">
      FRAME 0000
    </span>
  );
}

export function StadiumScene() {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const test = document.createElement('canvas');
      setSupported(Boolean(test.getContext('webgl2') || test.getContext('webgl')));
    } catch {
      setSupported(false);
    }
  }, []);

  if (supported === false) {
    return (
      <div className="flex h-[360px] w-full flex-col items-center justify-center gap-4 border-2 border-primary/40 bg-white p-8 text-center md:h-[520px]" role="img" aria-label="3D stadium preview unavailable because WebGL is not supported in this browser">
        <div className="grid h-16 w-16 place-items-center bg-primary font-mono text-2xl font-bold text-black">AQ</div>
        <p className="max-w-sm text-sm text-stone-600">
          3D stadium preview needs WebGL, which this browser could not provide.
          All live charts, modules and data below still work normally.
        </p>
        <div className="flex items-end gap-2" aria-hidden="true">
          {[42, 66, 54, 82, 96].map((h, i) => (
            <span key={i} className="block w-8" style={{ height: `${h}px`, backgroundColor: i % 2 ? '#EAAA00' : '#FF4D00' }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[360px] w-full overflow-hidden border-2 border-primary/40 bg-white md:h-[520px]">
      <Canvas camera={{ position: [0, 2.2, 8], fov: 42 }}>
        <color attach="background" args={['#0B0B0B']} />
        <fog attach="fog" args={['#0B0B0B', 8, 16]} />
        <StadiumCore />
      </Canvas>
      <FrameTicker />
    </div>
  );
}
