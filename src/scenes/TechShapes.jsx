import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const BLUE = '#38bdf8';
export const INDIGO = '#818cf8';

// Slowly rotating (and gently bobbing) wrapper
export function Spin({ speed = 0.3, tilt = 0, children, ...props }) {
  const ref = useRef();
  useFrame((state, delta) => {
    ref.current.rotation.y += delta * speed;
    ref.current.rotation.x = tilt + Math.sin(state.clock.elapsedTime * 0.5) * 0.12;
  });
  return (
    <group {...props}>
      <group ref={ref}>{children}</group>
    </group>
  );
}

export function Glow({ color = BLUE, intensity = 1.4, ...props }) {
  return <meshStandardMaterial color={color} emissive={color} emissiveIntensity={intensity} {...props} />;
}

export function Ring({ radius, color = BLUE, rotation }) {
  return (
    <mesh rotation={rotation}>
      <torusGeometry args={[radius, 0.018, 8, 80]} />
      <Glow color={color} />
    </mesh>
  );
}

// Faceted glass-like core with a wireframe shell
export function Crystal({ size = 1.3, color = BLUE, detail = 0 }) {
  return (
    <group>
      <mesh>
        <icosahedronGeometry args={[size, detail]} />
        <meshStandardMaterial color="#0f172a" emissive={color} emissiveIntensity={0.35} metalness={0.7} roughness={0.2} flatShading />
      </mesh>
      <mesh scale={1.35}>
        <icosahedronGeometry args={[size, 1]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

// Points spread evenly on a sphere, linked to their near neighbours
export function NodeNetwork({ count = 26, radius = 2, color = BLUE }) {
  const { points, lines } = useMemo(() => {
    const pts = Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.39996;
      return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(radius);
    });
    const seg = [];
    pts.forEach((p, i) =>
      pts.slice(i + 1).forEach((q) => {
        if (p.distanceTo(q) < radius * 0.85) seg.push(p.x, p.y, p.z, q.x, q.y, q.z);
      })
    );
    return { points: pts, lines: new Float32Array(seg) };
  }, [count, radius]);

  return (
    <group>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={color} transparent opacity={0.35} />
      </lineSegments>
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.07, 8, 8]} />
          <Glow color={i % 3 ? color : INDIGO} intensity={2} />
        </mesh>
      ))}
    </group>
  );
}

// 3 x 3 x 3 block of data cubes
export function CubeCluster({ color = BLUE }) {
  const cells = [-0.85, 0, 0.85];
  return (
    <group>
      {cells.flatMap((x) =>
        cells.flatMap((y) =>
          cells.map((z) => (
            <mesh key={`${x}${y}${z}`} position={[x, y, z]}>
              <boxGeometry args={[0.55, 0.55, 0.55]} />
              <meshStandardMaterial color="#1e293b" emissive={color} emissiveIntensity={(x + y + z) > 0 ? 0.9 : 0.15} metalness={0.6} roughness={0.3} />
            </mesh>
          ))
        )
      )}
    </group>
  );
}

export function Lights({ color = BLUE }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <pointLight position={[-4, 1, 4]} intensity={24} distance={28} color={color} />
      <pointLight position={[3, -3, 3]} intensity={14} distance={24} color={INDIGO} />
    </>
  );
}
