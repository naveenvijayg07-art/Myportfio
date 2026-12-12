import React from 'react';
import { Lights, Crystal, Ring, Spin, INDIGO } from './TechShapes';

export default function AboutCoreScene({ position = [0, 0, -12] }) {
  return (
    <group position={position}>
      <Lights />
      <group position={[-3.3, 0.2, 0]}>
        <Spin speed={0.35}>
          <Crystal size={1.35} />
        </Spin>
        <Spin speed={-0.5} tilt={0.3}>
          <Ring radius={2.6} rotation={[Math.PI / 2.4, 0, 0]} />
          <Ring radius={3} color={INDIGO} rotation={[Math.PI / 1.7, 0.4, 0]} />
        </Spin>
      </group>
    </group>
  );
}
