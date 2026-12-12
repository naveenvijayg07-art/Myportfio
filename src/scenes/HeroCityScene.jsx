import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles, Float } from '@react-three/drei';
import * as THREE from 'three';

export default function HeroCityScene() {
  const runeRingRef = useRef();
  const doomBeamRef = useRef();

  // Gothic Fortress Ruins & Steel Pylons lining the approach to Castle Doom
  const fortressPillars = useMemo(() => {
    const items = [];
    for (let i = 0; i < 44; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const x = side * (6.2 + Math.random() * 20);
      const z = -2 - Math.random() * 58;
      const width = 1.6 + Math.random() * 2.4;
      const depth = 1.6 + Math.random() * 2.4;
      const height = 5 + Math.random() * 16;
      const isDoomGreen = Math.random() > 0.45;
      items.push({
        position: [x, height / 2 - 4, z],
        scale: [width, height, depth],
        glowColor: isDoomGreen ? '#10b981' : '#ea580c'
      });
    }
    return items;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (runeRingRef.current) {
      runeRingRef.current.rotation.z -= delta * 0.4;
    }
    if (doomBeamRef.current) {
      doomBeamRef.current.material.opacity = 0.28 + Math.sin(t * 2.8) * 0.08;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Dramatic Battlefield Lighting: Emerald Doom Sorcery + Molten Fire */}
      <directionalLight position={[12, 22, 10]} intensity={2.2} color="#ff5500" />
      <directionalLight position={[-14, 18, -6]} intensity={2.4} color="#10b981" />
      <pointLight position={[0, 9, -34]} intensity={24} distance={55} color="#10b981" />

      {/* CASTLE DOOM CITADEL (Latverian Brutalist-Gothic Fortress) */}
      <group position={[0, -4, -38]}>
        {/* Central Keep */}
        <mesh position={[0, 11, 0]}>
          <boxGeometry args={[7.5, 22, 5.5]} />
          <meshStandardMaterial color="#141917" metalness={0.75} roughness={0.45} />
        </mesh>

        {/* Left & Right Citadel Bastions */}
        <mesh position={[-5.2, 8.5, 0.6]}>
          <boxGeometry args={[3.4, 17, 4.2]} />
          <meshStandardMaterial color="#101413" metalness={0.8} roughness={0.4} />
        </mesh>
        <mesh position={[5.2, 8.5, 0.6]}>
          <boxGeometry args={[3.4, 17, 4.2]} />
          <meshStandardMaterial color="#101413" metalness={0.8} roughness={0.4} />
        </mesh>

        {/* Gothic Pointed Crown Spires */}
        <mesh position={[0, 24.5, 0]}>
          <coneGeometry args={[3.8, 5.5, 4]} />
          <meshStandardMaterial color="#0d1110" metalness={0.85} roughness={0.35} />
        </mesh>
        <mesh position={[-5.2, 19, 0.6]}>
          <coneGeometry args={[2.1, 4.2, 4]} />
          <meshStandardMaterial color="#0d1110" metalness={0.85} roughness={0.35} />
        </mesh>
        <mesh position={[5.2, 19, 0.6]}>
          <coneGeometry args={[2.1, 4.2, 4]} />
          <meshStandardMaterial color="#0d1110" metalness={0.85} roughness={0.35} />
        </mesh>

        {/* DOCTOR DOOM EMERALD ARCANE SEAL ON CITADEL WALL */}
        <group position={[0, 13.5, 2.85]}>
          <mesh ref={runeRingRef}>
            <torusGeometry args={[2.35, 0.14, 16, 6]} />
            <meshStandardMaterial color="#10b981" emissive="#059669" emissiveIntensity={3.5} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 6]}>
            <torusGeometry args={[1.65, 0.09, 16, 4]} />
            <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={3.2} />
          </mesh>
          {/* Central Iron-Green Core */}
          <mesh>
            <octahedronGeometry args={[0.75, 0]} />
            <meshStandardMaterial color="#6ee7b7" emissive="#10b981" emissiveIntensity={4} />
          </mesh>
        </group>
      </group>

      {/* Emerald Sky-Piercing Sorcery Pillar behind Castle Doom */}
      <mesh ref={doomBeamRef} position={[0, 16, -38]}>
        <cylinderGeometry args={[0.5, 2.4, 44, 24, 1, true]} />
        <meshBasicMaterial
          color="#10b981"
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Flaming Warground Braziers along the Stone Causeway */}
      {[-4.2, 4.2].map((xPos, idx) =>
        [-6, -16, -26].map((zPos, j) => (
          <group key={`${idx}-${j}`} position={[xPos, -3.2, zPos]}>
            <mesh>
              <cylinderGeometry args={[0.45, 0.65, 1.6, 8]} />
              <meshStandardMaterial color="#1c1917" metalness={0.8} roughness={0.5} />
            </mesh>
            <pointLight position={[0, 1.4, 0]} intensity={8} distance={14} color="#ff4500" />
            <mesh position={[0, 1.1, 0]}>
              <coneGeometry args={[0.38, 0.9, 8]} />
              <meshBasicMaterial color="#ff5500" />
            </mesh>
          </group>
        ))
      )}

      {/* Gothic Fortress Ruins */}
      {fortressPillars.map((b, idx) => (
        <group key={idx} position={b.position}>
          <mesh scale={b.scale}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#131715" metalness={0.65} roughness={0.55} />
          </mesh>
          <mesh position={[0, 0, b.scale[2] * 0.51]} scale={[0.09, b.scale[1] * 0.78, 0.06]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial
              color={b.glowColor}
              emissive={b.glowColor}
              emissiveIntensity={2.4}
            />
          </mesh>
        </group>
      ))}

      {/* Burning Volcanic Embers & Green Arcane Sparks */}
      <Float speed={1.5} floatIntensity={0.8}>
        <Sparkles count={80} scale={[34, 16, 48]} position={[0, 4, -18]} size={3.8} speed={0.75} color="#ff5500" />
      </Float>
      <Sparkles count={60} scale={[34, 18, 48]} position={[0, 6, -22]} size={2.8} speed={0.45} color="#10b981" />
    </group>
  );
}