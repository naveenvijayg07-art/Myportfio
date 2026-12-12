import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PATHS } from './logoPaths';

const rand = (i) => { const x = Math.sin(i * 91.7) * 43758.5; return x - Math.floor(x); };
const ease = (d, k) => 1 - Math.exp(-d * k);
const SIZE = 240;

// draws each logo on a hidden canvas; the particles are placed on the painted pixels
const DRAW = {
  // generic database (no single brand covers MSSQL + Oracle)
  sql: (g) => {
    for (const y of [3, 9.6, 16.2]) {
      g.beginPath();
      g.ellipse(12, y + 0.6, 9, 2.4, 0, Math.PI, 0);
      g.lineTo(21, y + 4);
      g.ellipse(12, y + 4, 9, 2.4, 0, 0, Math.PI);
      g.closePath();
      g.fill();
      g.globalCompositeOperation = 'destination-out';
      g.lineWidth = 0.9;
      g.beginPath();
      g.ellipse(12, y + 0.6, 9, 2.4, 0, 0, Math.PI);
      g.stroke();
      g.globalCompositeOperation = 'source-over';
    }
  },
  // natural language to SQL: an outlined chat bubble with solid letters
  chatsql: (g) => {
    g.lineWidth = 1.3;
    g.lineJoin = 'round';
    g.beginPath();
    g.roundRect(1, 2.5, 22, 15.5, 3.5);
    g.stroke();
    g.beginPath();
    g.moveTo(5, 18);
    g.lineTo(4, 22.5);
    g.lineTo(10.5, 18);
    g.fill();
    g.font = '900 9.5px Arial';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('SQL', 12, 10.7);
  },
  linkedin: (g) => {
    g.fillRect(1, 1, 22, 22);
    g.globalCompositeOperation = 'destination-out';
    g.fillRect(4.5, 9, 3.4, 10.5);
    g.beginPath();
    g.arc(6.2, 5.8, 2.1, 0, Math.PI * 2);
    g.fill();
    g.fillRect(10, 9, 3.3, 10.5);
    g.fillRect(16.4, 12, 3.3, 7.5);
    g.beginPath();
    g.arc(15.4, 13.4, 4.3, Math.PI, 0);
    g.lineTo(19.7, 13.6);
    g.lineTo(13.3, 13.6);
    g.fill();
  },
  email: (g) => {
    g.fillRect(1, 4, 22, 16);
    g.globalCompositeOperation = 'destination-out';
    g.lineWidth = 1.8;
    g.beginPath();
    g.moveTo(1, 5);
    g.lineTo(12, 13.5);
    g.lineTo(23, 5);
    g.stroke();
  }
};

const COLORS = {
  react: '#1389b5', python: '#2f6896', nodedotjs: '#3c873a', typescript: '#2a68b0', chatsql: '#4f46a5',
  sql: '#1f5f8b', github: '#181717', leetcode: '#c47c00', linkedin: '#0a66c2', email: '#1f4e6e', sphere: '#1f4e6e'
};

function sample(name, count) {
  const c = document.createElement('canvas');
  c.width = c.height = SIZE;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.scale(SIZE / 24, SIZE / 24);
  if (DRAW[name]) DRAW[name](g);
  else g.fill(new Path2D(PATHS[name]));
  const data = g.getImageData(0, 0, SIZE, SIZE).data;
  const hits = [];
  for (let y = 0; y < SIZE; y += 2)
    for (let x = 0; x < SIZE; x += 2) if (data[(y * SIZE + x) * 4 + 3] > 128) hits.push([x, y]);

  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const base = new THREE.Color(COLORS[name]);
  const yellow = new THREE.Color('#d9a400');
  for (let i = 0; i < count; i++) {
    // step through the pixels so the coverage is even
    const [x, y] = hits[Math.floor(((i + rand(i)) / count) * hits.length)];
    pos.set([x / SIZE - 0.5 + (rand(i + 1) - 0.5) * 0.008, 0.5 - y / SIZE + (rand(i + 2) - 0.5) * 0.008, (rand(i + 3) - 0.5) * 0.12], i * 3);
    const tint = name === 'python' && x + y > SIZE ? yellow : base;
    const shade = 0.85 + rand(i + 4) * 0.3;
    col.set([tint.r * shade, tint.g * shade, tint.b * shade], i * 3);
  }
  return { pos, col };
}

function sphere(count) {
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const base = new THREE.Color(COLORS.sphere);
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    pos.set([Math.cos(a) * r * 0.5, y * 0.5, Math.sin(a) * r * 0.5], i * 3);
    col.set([base.r, base.g, base.b], i * 3);
  }
  return { pos, col };
}

// one cloud that travels with the camera and reshapes at every stop
export default function LogoCloud({ scroll, stops, shape, gap, count = 4500 }) {
  const group = useRef();
  const points = useRef();
  const smooth = useRef(0);
  const lean = useRef(new THREE.Vector2());
  const ray = useMemo(() => new THREE.Ray(), []);
  const inverse = useMemo(() => new THREE.Matrix4(), []);
  const targets = useMemo(() => {
    const t = { sphere: sphere(count) };
    [...Object.keys(PATHS), ...Object.keys(DRAW)].forEach((n) => (t[n] = sample(n, count)));
    return t;
  }, [count]);
  const start = useMemo(() => ({ pos: targets.sphere.pos.slice(), col: targets.sphere.col.slice() }), [targets]);
  const dot = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 32;
    const g = c.getContext('2d');
    g.fillStyle = '#fff';
    g.beginPath();
    g.arc(16, 16, 15, 0, Math.PI * 2);
    g.fill();
    return new THREE.CanvasTexture(c);
  }, []);

  useFrame(({ clock, pointer, camera, raycaster }, d) => {
    smooth.current += (scroll.current - smooth.current) * ease(d, 4);
    const at = Math.max(0, Math.min(stops.length - 1, smooth.current));
    const a = Math.floor(at), b = Math.min(stops.length - 1, a + 1), f = at - a;
    const now = stops[Math.round(at)];
    const mix = (key) => stops[a][key] + (stops[b][key] - stops[a][key]) * f;

    const name = now.logo === 'contact' ? shape : now.logo;
    const loose = name === 'sphere'; // only the sphere plays with the mouse
    lean.current.x += ((loose ? pointer.x : 0) - lean.current.x) * ease(d, 3);
    lean.current.y += ((loose ? pointer.y : 0) - lean.current.y) * ease(d, 3);
    const lx = lean.current.x, ly = lean.current.y;
    const t = clock.elapsedTime;

    group.current.position.set(mix('x') + lx * 0.5, -at * gap + mix('y') + Math.sin(t * 0.8) * 0.18 + ly * 0.35, 0);
    group.current.scale.setScalar(Math.max(0.01, mix('size')));
    group.current.visible = at > 0.3; // the igloo has the first screen to itself
    points.current.rotation.y = loose ? t * 0.25 + lx * 1.6 : Math.sin(t * 0.7) * 0.4;
    points.current.rotation.x = -ly * 0.9;

    // the mouse ray in the cloud's own space, so particles can move out of its way
    if (loose) {
      points.current.updateWorldMatrix(true, false);
      raycaster.setFromCamera(pointer, camera);
      ray.copy(raycaster.ray).applyMatrix4(inverse.copy(points.current.matrixWorld).invert());
    }
    const o = ray.origin, v = ray.direction;
    const reach = 0.24, force = 0.2;

    const goal = targets[name] || targets.sphere;
    const geo = points.current.geometry.attributes;
    const k = ease(d, 6);
    // particles burst apart while travelling between two stops
    const burst = Math.sin(f * Math.PI) * 0.45;
    for (let i = 0; i < count * 3; i += 3) {
      let x = goal.pos[i] + (rand(i) - 0.5) * burst;
      let y = goal.pos[i + 1] + (rand(i + 1) - 0.5) * burst;
      let z = goal.pos[i + 2] + (rand(i + 2) - 0.5) * burst;
      if (loose) {
        const along = (x - o.x) * v.x + (y - o.y) * v.y + (z - o.z) * v.z;
        const dx = x - o.x - v.x * along, dy = y - o.y - v.y * along, dz = z - o.z - v.z * along;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < reach && dist > 1e-4) {
          const push = ((1 - dist / reach) * force) / dist;
          x += dx * push;
          y += dy * push;
          z += dz * push;
        }
      }
      const p = geo.position.array, c = geo.color.array;
      p[i] += (x - p[i]) * k;
      p[i + 1] += (y - p[i + 1]) * k;
      p[i + 2] += (z - p[i + 2]) * k;
      c[i] += (goal.col[i] - c[i]) * k;
      c[i + 1] += (goal.col[i + 1] - c[i + 1]) * k;
      c[i + 2] += (goal.col[i + 2] - c[i + 2]) * k;
    }
    geo.position.needsUpdate = true;
    geo.color.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <points ref={points} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[start.pos, 3]} />
          <bufferAttribute attach="attributes-color" args={[start.col, 3]} />
        </bufferGeometry>
        <pointsMaterial vertexColors size={0.055} map={dot} alphaTest={0.5} />
      </points>
    </group>
  );
}
