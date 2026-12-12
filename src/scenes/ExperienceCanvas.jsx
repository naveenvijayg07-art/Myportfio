import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import gsap from 'gsap';
import * as THREE from 'three';
import DarkEpicHeroScene from './DarkEpicHeroScene';
import AboutCoreScene from './AboutCoreScene';
import ProjectUniverseScene from './ProjectUniverseScene';
import ExperienceTimelineScene from './ExperienceTimelineScene';
import SkillsEcosystemScene from './SkillsEcosystemScene';
import ContactBeaconScene from './ContactBeaconScene';

// Eases each scene in (fade-scale) whenever its section mounts, so changes feel fluid
function SceneStage({ children }) {
  const ref = useRef();
  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    const k = 1 - Math.exp(-delta * 4);
    const s = g.scale.x + (1 - g.scale.x) * k;
    g.scale.setScalar(s);
    g.position.y += (0 - g.position.y) * k;
  });
  return (
    <group ref={ref} scale={0.86} position={[0, -1.2, 0]}>
      {children}
    </group>
  );
}

function CinematicCameraController({ entered, activeSection }) {
  const { camera } = useThree();
  const mouseTarget = useRef({ x: 0, y: 0 });
  const lookAtVec = useRef(new THREE.Vector3(0, 1.8, -32));

  useEffect(() => {
    // GSAP Dramatic Opening Dolly Shot when user clicks "ENTER EXPERIENCE"
    if (entered) {
      gsap.to(camera.position, {
        x: 0.4,
        y: -0.6,
        z: 9.2,
        duration: 2.8,
        ease: 'power3.inOut'
      });
      gsap.to(lookAtVec.current, {
        x: 0,
        y: 2.4,
        z: -42,
        duration: 2.8,
        ease: 'power3.inOut'
      });
    }
  }, [entered, camera]);
  useEffect(() => {
  if (!entered) return;
  gsap.to(lookAtVec.current, {
    x: 0, y: activeSection === 0 ? 2.4 : 0, z: activeSection === 0 ? -42 : -12,
    duration: 1.2, ease: 'power2.inOut'
  });
}, [activeSection, entered]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    mouseTarget.current.x = THREE.MathUtils.lerp(mouseTarget.current.x, state.pointer.x * 0.85, delta * 2.5);
    mouseTarget.current.y = THREE.MathUtils.lerp(mouseTarget.current.y, state.pointer.y * 0.45, delta * 2.5);

    if (!entered) {
      // Slow sweeping crane shot over the fractured abyss during Intro
      camera.position.x = Math.sin(t * 0.22) * 2.4;
      camera.position.y = 0.6 + Math.cos(t * 0.18) * 0.35;
      camera.position.z = 13.5;
      camera.lookAt(0, 3.2, -42);
    } else {
      camera.position.x += (mouseTarget.current.x - camera.position.x) * delta * 1.4;
      camera.position.y += (-0.6 + mouseTarget.current.y - camera.position.y) * delta * 1.4;
      camera.lookAt(lookAtVec.current);
    }
  });

  return null;
}

export default function ExperienceCanvas({ entered, activeSection, activeProjectIndex, selectedSkill, onSelectSkill }) {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.6, 13.5], fov: 46, near: 0.1, far: 120 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15
        }}
      >
        <fogExp2 attach="fog" args={['#050814', 0.016]} />

        <CinematicCameraController entered={entered} activeSection={activeSection} />
        <SceneStage key={activeSection}>
          {activeSection === 0 && <DarkEpicHeroScene />}
          {activeSection === 1 && <AboutCoreScene position={[-3.2, 0, -12]} />}
          {activeSection === 2 && <ProjectUniverseScene position={[0, 0, -12]} activeProjectIndex={activeProjectIndex} />}
          {activeSection === 3 && <ExperienceTimelineScene position={[0, 0, -12]} />}
          {activeSection === 4 && <SkillsEcosystemScene position={[0, 0, -12]} selectedSkill={selectedSkill} onSelectSkill={onSelectSkill} />}
          {activeSection === 5 && <ContactBeaconScene position={[0, 0, -12]} />}
        </SceneStage>

        {/* Real Cinema Post-Processing Stack */}
        {/* Light post stack: single cheap bloom pass, no MSAA / DoF / aberration */}
        <EffectComposer multisampling={0} disableNormalPass>
          <Bloom intensity={0.7} luminanceThreshold={1} luminanceSmoothing={0.2} mipmapBlur />
        </EffectComposer>
      </Canvas>
    </div>
  );
}