import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';

export default function ContactBeaconScene({ position = [0, 0, -250] }) {
  const ring1Ref = useRef();
  const ring2Ref = useRef();

  useFrame((_, delta) => {
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.3;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.22;
  });

  return (
    <group position={position}>
      <pointLight position={[0, 3, 4]} intensity={18} distance={36} color="#00d2ff" />
      <pointLight position={[0, -4, 2]} intensity={14} distance={30} color="#818cf8" />

      {/* Orbital Transmission Rings */}
      <group position={[0, 0.5, -5]}>
        <mesh ref={ring1Ref}>
          <torusGeometry args={[4.4, 0.06, 8, 80]} />
          <meshStandardMaterial color="#00d2ff" emissive="#00d2ff" emissiveIntensity={2.6} />
        </mesh>
        <mesh ref={ring2Ref} rotation={[0.4, 0.3, 0]}>
          <torusGeometry args={[3.5, 0.08, 8, 64]} />
          <meshStandardMaterial color="#818cf8" emissive="#818cf8" emissiveIntensity={2.4} />
        </mesh>
      </group>

      <Sparkles count={60} scale={[24, 14, 18]} size={3} speed={0.5} color="#00d2ff" />
    </group>
  );
}