import React from 'react';
import { Sparkles } from '@react-three/drei';
import { Lights, NodeNetwork, Ring, Spin, INDIGO } from './TechShapes';

export default function DarkEpicHeroScene() {
  return (
    <group position={[0, 1.2, -10]}>
      <Lights />
      <Spin speed={0.12}>
        <NodeNetwork count={40} radius={4.2} />
      </Spin>
      <Spin speed={-0.2} tilt={0.5}>
        <Ring radius={5.6} color={INDIGO} rotation={[Math.PI / 2.2, 0, 0]} />
      </Spin>
      <Sparkles count={50} scale={[18, 12, 12]} size={1.8} speed={0.25} color="#7dd3fc" opacity={0.45} />
    </group>
  );
}
