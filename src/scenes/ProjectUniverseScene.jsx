import React from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Lights, Crystal, CubeCluster, NodeNetwork, Ring, Spin, Glow } from './TechShapes';

export default function ProjectUniverseScene({ position = [0, 0, -12], activeProjectIndex = 0 }) {
  const color = (PROJECTS[activeProjectIndex] || PROJECTS[0]).themeColor;

  // one abstract object per project: data blocks, neural net, sound knot, query crystal
  const shapes = [
    <CubeCluster color={color} />,
    <NodeNetwork count={28} radius={1.9} color={color} />,
    <mesh>
      <torusKnotGeometry args={[1.15, 0.28, 96, 12]} />
      <Glow color={color} intensity={0.6} metalness={0.7} roughness={0.25} />
    </mesh>,
    <Crystal size={1.3} color={color} />
  ];

  return (
    <group position={position}>
      <Lights color={color} />
      <group position={[-3.3, 0.2, 0]}>
        <Spin speed={0.4} tilt={0.35}>{shapes[activeProjectIndex]}</Spin>
        <Spin speed={-0.3}>
          <Ring radius={2.75} color={color} />
        </Spin>
      </group>
    </group>
  );
}
