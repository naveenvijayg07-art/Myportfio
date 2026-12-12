import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Float } from '@react-three/drei';
import { SKILLS_ECOSYSTEM } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';

export default function SkillsEcosystemScene({
  position = [0, 0, -204],
  selectedSkill,
  onSelectSkill
}) {
  const clusterRef = useRef();
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useFrame((state, delta) => {
    if (clusterRef.current) {
      clusterRef.current.rotation.y += delta * 0.16;
    }
  });

  return (
    <group position={position}>
      <pointLight position={[0, 0, 3]} intensity={18} distance={30} color="#00d2ff" />
      <pointLight position={[0, 4, -3]} intensity={12} distance={30} color="#818cf8" />

      {/* Central Neural Sun */}
      <mesh position={[0, 0.2, 0]}>
        <sphereGeometry args={[0.85, 24, 24]} />
        <meshStandardMaterial
          color="#818cf8"
          emissive="#6366f1"
          emissiveIntensity={3}
        />
      </mesh>

      {/* Orbital Rings */}
      {[2.4, 3.6, 4.8].map((radius, idx) => (
        <mesh key={idx} position={[0, 0.2, 0]} rotation={[Math.PI / 2.3, idx * 0.25, 0]}>
          <torusGeometry args={[radius, 0.015, 8, 64]} />
          <meshBasicMaterial color="#334155" transparent opacity={0.55} />
        </mesh>
      ))}

      {/* Interactive Floating Skill Nodes */}
      <group ref={clusterRef} position={[0, 0.2, 0]}>
        {SKILLS_ECOSYSTEM.map((skill, idx) => {
          const angle = (idx / SKILLS_ECOSYSTEM.length) * Math.PI * 2;
          const radius = 2.1 + skill.orbit * 0.9;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const y = Math.sin(idx * 1.7) * 1.35;
          const isActive = hoveredIdx === idx || selectedSkill?.name === skill.name;

          return (
            <group key={skill.name} position={[x, y, z]}>
              <Float speed={2.2} floatIntensity={0.45}>
                <mesh
                  scale={isActive ? 1.45 : 1}
                  onPointerOver={(e) => {
                    e.stopPropagation();
                    setHoveredIdx(idx);
                    audioEngine.playHover();
                    document.body.style.cursor = 'pointer';
                  }}
                  onPointerOut={() => {
                    setHoveredIdx(null);
                    document.body.style.cursor = 'auto';
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectSkill(skill);
                    audioEngine.playPulse(280, 0.25);
                  }}
                >
                  <octahedronGeometry args={[0.32, 1]} />
                  <meshStandardMaterial
                    color={skill.color}
                    emissive={skill.color}
                    emissiveIntensity={isActive ? 3.2 : 1.6}
                    metalness={0.85}
                    roughness={0.2}
                  />
                </mesh>

                <Html center distanceFactor={11} zIndexRange={[10, 0]}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectSkill(skill);
                      audioEngine.playPulse(280, 0.25);
                    }}
                    className={`px-2 py-0.5 rounded text-[11px] font-mono-code whitespace-nowrap transition-all border backdrop-blur-md ${
                      isActive
                        ? 'bg-black/80 text-white border-indigo-400 scale-110 shadow-[0_0_15px_rgba(129,140,248,0.6)]'
                        : 'bg-black/65 text-slate-200 border-white/15 hover:border-cyan-400'
                    }`}
                  >
                    {skill.name}
                  </button>
                </Html>
              </Float>
            </group>
          );
        })}
      </group>
    </group>
  );
}