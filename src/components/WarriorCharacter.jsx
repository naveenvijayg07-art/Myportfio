import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { capeVertexShader, capeFragmentShader } from '../shaders/epicShaders';

export default function WarriorCharacter({
  position = [-0.85, 1.38, -0.4],
  rotation = [0, 0.28, 0]
}) {
  const rootRef = useRef();
  const torsoRef = useRef();
  const headRef = useRef();
  const rightArmRef = useRef();
  const leftArmRef = useRef();
  const bladeGlowRef = useRef();
  const capeMatRef = useRef();

  const capeUniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (capeMatRef.current) {
      capeMatRef.current.uniforms.uTime.value = t;
    }

    // 1. Heavy, grounded combat breathing & wind-bracing stance
    if (torsoRef.current) {
      torsoRef.current.position.y = 0.72 + Math.sin(t * 2.2) * 0.025;
      torsoRef.current.rotation.x = 0.08 + Math.sin(t * 2.2) * 0.03;
      torsoRef.current.rotation.z = Math.cos(t * 1.4) * 0.025;
    }

    // 2. Subtle head scan looking up toward the colossal shattered gate
    if (headRef.current) {
      headRef.current.rotation.x = -0.18 + Math.sin(t * 1.6) * 0.04;
      headRef.current.rotation.y = Math.sin(t * 0.9) * 0.12;
    }

    // 3. Sword arm (right arm) grounded combat poise & energy surge
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z = -0.22 + Math.sin(t * 2.2) * 0.035;
      rightArmRef.current.rotation.x = 0.18 + Math.cos(t * 1.8) * 0.03;
    }

    // 4. Left arm bracing against the storm wind
    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = 0.26 + Math.cos(t * 2.5) * 0.05;
      leftArmRef.current.rotation.x = -0.14 + Math.sin(t * 2.1) * 0.04;
    }

    // 5. Pulsing crimson blade aura
    if (bladeGlowRef.current) {
      bladeGlowRef.current.intensity = 3.5 + Math.sin(t * 5.0) * 1.4;
    }
  });

  return (
    <group ref={rootRef} position={position} rotation={rotation}>
      {/* LEGS (Grounded Wide Combat Stance) */}
      <group position={[-0.14, 0.42, -0.05]} rotation={[0.08, 0, 0.06]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.075, 0.34, 6, 12]} />
          <meshStandardMaterial color="#060405" roughness={0.9} />
        </mesh>
      </group>
      <group position={[0.14, 0.42, 0.06]} rotation={[-0.12, 0, -0.07]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.075, 0.34, 6, 12]} />
          <meshStandardMaterial color="#060405" roughness={0.9} />
        </mesh>
      </group>

      {/* ARTICULATED UPPER TORSO */}
      <group ref={torsoRef} position={[0, 0.72, 0]}>
        {/* Chest & Armored Core */}
        <mesh castShadow>
          <capsuleGeometry args={[0.17, 0.38, 8, 16]} />
          <meshStandardMaterial color="#070506" metalness={0.6} roughness={0.5} />
        </mesh>

        {/* Shoulder Pauldrons */}
        <mesh position={[-0.22, 0.16, 0]} rotation={[0, 0, 0.3]}>
          <sphereGeometry args={[0.11, 12, 12]} />
          <meshStandardMaterial color="#0b0708" metalness={0.8} roughness={0.35} />
        </mesh>
        <mesh position={[0.22, 0.16, 0]} rotation={[0, 0, -0.3]}>
          <sphereGeometry args={[0.11, 12, 12]} />
          <meshStandardMaterial color="#0b0708" metalness={0.8} roughness={0.35} />
        </mesh>

        {/* HEAD & GLOWING ANIME EYE VISOR */}
        <group ref={headRef} position={[0, 0.36, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.125, 16, 16]} />
            <meshStandardMaterial color="#050405" roughness={0.85} />
          </mesh>
          {/* Glowing Crimson Eye Rim */}
          <mesh position={[0.07, 0.01, -0.095]} rotation={[0, -0.45, 0.12]}>
            <boxGeometry args={[0.065, 0.018, 0.02]} />
            <meshStandardMaterial
              color="#ff2a1a"
              emissive="#ff2a1a"
              emissiveIntensity={4.5}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* LEFT ARM (Bracing in Wind) */}
        <group ref={leftArmRef} position={[-0.23, 0.14, 0]}>
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[0.055, 0.34, 6, 12]} />
            <meshStandardMaterial color="#060405" roughness={0.85} />
          </mesh>
        </group>

        {/* RIGHT ARM + CRIMSON ENERGY GREATSWORD */}
        <group ref={rightArmRef} position={0.23 ? [0.23, 0.14, 0] : [0, 0, 0]}>
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[0.055, 0.34, 6, 12]} />
            <meshStandardMaterial color="#060405" roughness={0.85} />
          </mesh>

          {/* Greatsword Hilt & Glowing Blade */}
          <group position={[0.02, -0.42, -0.08]} rotation={[0.45, 0, -0.15]}>
            {/* Crossguard */}
            <mesh>
              <boxGeometry args={[0.26, 0.04, 0.05]} />
              <meshStandardMaterial color="#1c1917" metalness={0.9} roughness={0.2} />
            </mesh>
            {/* Dark Obsidian Blade */}
            <mesh position={[0, -0.68, 0]}>
              <boxGeometry args={[0.075, 1.32, 0.018]} />
              <meshStandardMaterial color="#090506" metalness={0.95} roughness={0.15} />
            </mesh>
            {/* Molten Crimson Energy Edge */}
            <mesh position={[0, -0.68, 0]}>
              <boxGeometry args={[0.088, 1.34, 0.01]} />
              <meshStandardMaterial
                color="#ff2a1a"
                emissive="#dc2626"
                emissiveIntensity={3.8}
                toneMapped={false}
              />
            </mesh>
            <pointLight
              ref={bladeGlowRef}
              position={[0, -0.55, 0.12]}
              intensity={3.5}
              distance={4.5}
              color="#ff2a1a"
            />
          </group>
        </group>

        {/* GLSL REAL-TIME WIND-SIMULATED CLOAK */}
        <mesh position={[0, -0.38, 0.14]} rotation={[0.12, 0, 0]}>
          <planeGeometry args={[0.68, 1.25, 24, 32]} />
          <shaderMaterial
            ref={capeMatRef}
            vertexShader={capeVertexShader}
            fragmentShader={capeFragmentShader}
            uniforms={capeUniforms}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
}