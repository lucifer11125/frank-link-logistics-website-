'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function GlobeParticles() {
  const count = 800;
  const ref = useRef<THREE.Points>(null);

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.1 + Math.random() * 0.15;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      sz[i] = Math.random() * 2 + 0.5;
    }
    return [pos, sz];
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color="#d4a24e"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function GlobeCore() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        <Sphere args={[2, 64, 64]}>
          <MeshDistortMaterial
            color="#0f1d33"
            emissive="#1a2d4d"
            emissiveIntensity={0.3}
            roughness={0.7}
            metalness={0.8}
            distort={0.15}
            speed={2}
            transparent
            opacity={0.9}
          />
        </Sphere>
        <GlobeParticles />
      </mesh>
    </Float>
  );
}

function ShippingRoute({ start, end, color, speed }: { start: [number, number, number]; end: [number, number, number]; color: string; speed: number }) {
  const lineRef = useRef<THREE.Line>(null);
  const dotRef = useRef<THREE.Mesh>(null);

  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const segments = 50;
    const mid = new THREE.Vector3(
      (start[0] + end[0]) / 2,
      (start[1] + end[1]) / 2 + 0.8,
      (start[2] + end[2]) / 2
    );
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const oneMinT = 1 - t;
      const pt = new THREE.Vector3(
        oneMinT * oneMinT * start[0] + 2 * oneMinT * t * mid.x + t * t * end[0],
        oneMinT * oneMinT * start[1] + 2 * oneMinT * t * mid.y + t * t * end[1],
        oneMinT * oneMinT * start[2] + 2 * oneMinT * t * mid.z + t * t * end[2]
      );
      pts.push(pt);
    }
    return pts;
  }, [start, end]);

  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);

  useFrame((state) => {
    if (dotRef.current) {
      const t = (state.clock.elapsedTime * speed * 0.15) % 1;
      const pos = curve.getPoint(t);
      dotRef.current.position.copy(pos);
    }
  });

  return (
    <group>
      <line ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={points.length}
            array={new Float32Array(points.flatMap(p => [p.x, p.y, p.z]))}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color={color} transparent opacity={0.25} />
      </line>
      <mesh ref={dotRef}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

function Routes() {
  const routes = useMemo(() => [
    { start: [0.5, 1.2, 1.7] as [number, number, number], end: [-1.5, 0.8, 1.2], color: '#d4a24e', speed: 0.8 },
    { start: [1.0, 0.5, 1.8] as [number, number, number], end: [-0.8, -1.0, 1.7], color: '#f0c96e', speed: 1.2 },
    { start: [-0.3, 1.8, 0.5] as [number, number, number], end: [1.2, -0.5, 1.6], color: '#d4a24e', speed: 0.6 },
    { start: [1.8, 0.2, -0.5] as [number, number, number], end: [-1.0, 1.0, -1.5], color: '#f0c96e', speed: 1.0 },
  ], []);

  return (
    <group>
      {routes.map((r, i) => (
        <ShippingRoute key={i} {...r} />
      ))}
    </group>
  );
}

export default function Globe3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 3, 5]} intensity={0.8} color="#f0c96e" />
        <pointLight position={[-5, -3, 5]} intensity={0.3} color="#1a2d4d" />
        <GlobeCore />
        <Routes />
      </Canvas>
    </div>
  );
}