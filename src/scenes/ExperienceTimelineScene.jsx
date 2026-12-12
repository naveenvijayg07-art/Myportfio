import React from 'react';
import { Float } from '@react-three/drei';
import { Lights, Glow, Spin, BLUE, INDIGO } from './TechShapes';

// three rising steps: a simple picture of career growth
export default function ExperienceTimelineScene({ position = [0, 0, -12] }) {
  return (
    <group position={position}>
      <Lights />
      <Spin speed={0.15} tilt={0.3} position={[-4.4, -0.3, 0]}>
        {[0, 1, 2].map((i) => (
          <group key={i} position={[(i - 1) * 1.5, i * 0.9 - 1.2, 0]}>
            <mesh>
              <boxGeometry args={[1.2, 0.3, 1.2]} />
              <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.25} />
            </mesh>
            <Float speed={2} floatIntensity={0.6}>
              <mesh position={[0, 0.85, 0]}>
                <octahedronGeometry args={[0.35, 0]} />
                <Glow color={i === 1 ? INDIGO : BLUE} />
              </mesh>
            </Float>
          </group>
        ))}
      </Spin>
    </group>
  );
}
