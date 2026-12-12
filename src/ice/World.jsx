import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import LogoCloud from './LogoCloud';

export const GAP = 14; // vertical distance between two scroll stops
const BG = '#cdd6de';
const rand = (i) => { const x = Math.sin(i * 91.7) * 43758.5; return x - Math.floor(x); };
const ease = (d, k = 3) => 1 - Math.exp(-d * k);

// camera slides down through the world as the page scrolls
function Rig({ scroll }) {
  const pos = useRef(0);
  useFrame(({ camera, pointer }, d) => {
    pos.current += (scroll.current - pos.current) * ease(d, 4);
    const y = -pos.current * GAP;
    camera.position.x += (pointer.x * 1.2 - camera.position.x) * ease(d);
    camera.position.y = y + 1.2 + pointer.y * 0.5;
    camera.position.z = 12;
    camera.lookAt(0, y + 0.2, 0);
  });
  return null;
}

// only draw a stop when the camera is close to it
function Station({ index, scroll, children }) {
  const ref = useRef();
  useFrame(() => { ref.current.visible = Math.abs(scroll.current - index) < 1.3; });
  return <group ref={ref} position={[0, -index * GAP, 0]}>{children}</group>;
}

// igloo made of ice blocks: assembles on load, breaks apart as you leave
function Igloo({ scroll }) {
  const ref = useRef();
  const blocks = useMemo(() => {
    const list = [];
    const R = 2.9;
    for (let ring = 0; ring < 7; ring++) {
      const phi = (ring / 7.4) * (Math.PI / 2);
      const count = Math.max(6, Math.round((2 * Math.PI * R * Math.cos(phi)) / 0.8));
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + ring * 0.3;
        if (ring < 3 && Math.abs(Math.atan2(Math.sin(a - Math.PI / 2), Math.cos(a - Math.PI / 2))) < 0.36) continue; // doorway
        const p = new THREE.Vector3(Math.cos(a) * Math.cos(phi) * R, Math.sin(phi) * R, Math.sin(a) * Math.cos(phi) * R);
        list.push({ p, out: p.clone().multiplyScalar(2), size: [(2 * Math.PI * R * Math.cos(phi)) / count - 0.06, 0.52, 0.34] });
      }
    }
    // entrance tunnel
    for (let z = 0; z < 2; z++)
      for (let i = 0; i <= 6; i++) {
        const a = (i / 6) * Math.PI;
        const p = new THREE.Vector3(Math.cos(a) * 1.05, Math.sin(a) * 1.05, 3.05 + z * 0.55);
        list.push({ p, out: new THREE.Vector3(Math.cos(a) * 3, Math.sin(a) * 3, 3), size: [0.5, 0.34, 0.5], tunnel: true, a });
      }
    list.push({ p: new THREE.Vector3(0, R, 0), out: new THREE.Vector3(0, 6, 0), size: [0.9, 0.34, 0.9], cap: true });
    return list;
  }, []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const t = useRef(0);

  useFrame((_, d) => {
    t.current = Math.min(1, t.current + d * 0.45);
    const apart = Math.max(1 - t.current, 0) ** 2 * 1.6 + Math.min(1, Math.max(0, scroll.current));
    blocks.forEach((b, i) => {
      dummy.position.copy(b.p).addScaledVector(b.out, apart * (0.35 + rand(i)));
      if (b.tunnel) dummy.rotation.set(0, 0, b.a - Math.PI / 2);
      else if (b.cap) dummy.rotation.set(0, 0, 0);
      else dummy.lookAt(dummy.position.x * 2, dummy.position.y * 2, dummy.position.z * 2);
      dummy.rotation.x += apart * (rand(i + 5) - 0.5) * 3;
      dummy.scale.set(...b.size);
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  useLayoutEffect(() => {
    const c = new THREE.Color();
    blocks.forEach((_, i) => ref.current.setColorAt(i, c.setHSL(0.57, 0.22, 0.74 + rand(i + 9) * 0.18)));
    ref.current.instanceColor.needsUpdate = true;
  }, [blocks]);

  return (
    <instancedMesh ref={ref} args={[null, null, blocks.length]} frustumCulled={false}>
      <boxGeometry />
      <meshStandardMaterial roughness={0.55} metalness={0.05} />
    </instancedMesh>
  );
}

function Mountains() {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(90, 70, 64, 48);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      const far = Math.min(1, Math.max(0, (Math.hypot(x, z * 1.2) - 7) / 16));
      const n = Math.abs(Math.sin(x * 0.21) * Math.cos(z * 0.27)) * 8 + Math.abs(Math.sin(x * 0.57 + z * 0.41)) * 2.5 + rand(i) * 0.6;
      p.setY(i, far * n);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <mesh geometry={geo} position={[0, -0.3, -4]}>
      <meshStandardMaterial color="#e3e9ef" flatShading roughness={0.9} />
    </mesh>
  );
}

function Snow({ count = 700 }) {
  const ref = useRef();
  const pos = useMemo(() => new Float32Array(Array.from({ length: count * 3 }, (_, i) => (rand(i) - 0.5) * (i % 3 === 1 ? 20 : 30))), [count]);
  useFrame(({ camera }, d) => {
    const p = ref.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      let y = p.getY(i) - d * (0.5 + rand(i));
      if (y < -10) y += 20;
      p.setY(i, y);
    }
    p.needsUpdate = true;
    ref.current.position.y = camera.position.y;
  });
  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry>
      <pointsMaterial color="#ffffff" size={0.07} transparent opacity={0.9} />
    </points>
  );
}

// ice cube frame around the particle logo: turns with the mouse
function IceCube({ x, size = 3.4 }) {
  const ref = useRef();
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(size, size, size)), [size]);
  useFrame(({ clock, pointer }, d) => {
    ref.current.rotation.y += (0.55 + pointer.x * 0.6 + Math.sin(clock.elapsedTime * 0.3) * 0.15 - ref.current.rotation.y) * ease(d);
    ref.current.rotation.x += (0.18 - pointer.y * 0.35 - ref.current.rotation.x) * ease(d);
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.18;
  });
  return (
    <group position-x={x}>
      <group ref={ref}>
        <mesh>
          <boxGeometry args={[size, size, size]} />
          <meshStandardMaterial color="#dff1ff" transparent opacity={0.2} roughness={0.08} metalness={0.3} depthWrite={false} />
        </mesh>
        <lineSegments geometry={edges}><lineBasicMaterial color="#ffffff" /></lineSegments>
      </group>
    </group>
  );
}

export default function World({ scroll, projects, shape }) {
  const { viewport } = useThree();
  const narrow = viewport.aspect < 1;
  const side = narrow ? 0 : Math.min(4, viewport.width * 0.22);
  // ERP = SQL, ticket engine = Python, voice app = Node.js, chatbot = chat + SQL
  const logos = ['sql', 'python', 'nodedotjs', 'chatsql'];
  const last = projects.length;

  // where the particle logo sits at every scroll stop, and what it shows
  const stop = (logo, x, size, y = 0) => ({ logo, x, size, y });
  const stops = [
    stop('react', side, 0),
    stop('react', -side, narrow ? 1.7 : 2.1),
    ...projects.map((p, i) => stop(logos[i % logos.length], i % 2 ? -side : side, narrow ? 1.35 : 2.35, narrow ? 3.1 : 0)),
    stop('python', -side, 1.5),
    stop('typescript', -side, 1.55),
    stop('contact', side, narrow ? 3.2 : 5.2, narrow ? 2 : 0)
  ];

  return (
    <>
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 14, 42]} />
      <hemisphereLight args={['#ffffff', '#7e95a8', 1.5]} />
      <directionalLight position={[6, 8, 5]} intensity={1.6} />
      <Rig scroll={scroll} />
      <Snow />

      <Station index={0} scroll={scroll}>
        <group position={[side * 0.8, -2.2, 0]} scale={narrow ? 0.62 : 0.95}>
          <Igloo scroll={scroll} />
        </group>
        <group position={[0, -2.4, 0]}><Mountains /></group>
      </Station>

      <Station index={1} scroll={scroll}>
        <IceCube x={-side} size={narrow ? 2.6 : 3.2} />
      </Station>

      {projects.map((p, i) => (
        <Station key={p.id} index={i + 2} scroll={scroll}>
          <group position-y={narrow ? 3.1 : 0}>
            <IceCube x={i % 2 ? -side : side} size={narrow ? 2 : 3.6} />
          </group>
        </Station>
      ))}

      <Station index={last + 2} scroll={scroll}>
        <IceCube x={-side} size={2.2} />
      </Station>
      <Station index={last + 3} scroll={scroll}>
        <IceCube x={-side} size={2.4} />
      </Station>

      <LogoCloud scroll={scroll} stops={stops} shape={shape} gap={GAP} />
    </>
  );
}
