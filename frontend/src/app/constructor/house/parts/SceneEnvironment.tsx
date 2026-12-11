'use client';

import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Sky, Clouds, Cloud } from '@react-three/drei';

interface SceneEnvironmentProps {
  /** Радиус участка */
  plotRadius?: number;
  /** Ось подъездной площадки — совпадает с гаражом, если он есть */
  drivewayX?: number;
}

/** Крона по краю участка — дом остаётся в кадре, деревья только обрамляют */
const TREES: Array<{ position: [number, number]; scale: number; kind: 'conifer' | 'broadleaf' }> = [
  { position: [-16.5, -5], scale: 1.15, kind: 'broadleaf' },
  { position: [16, -7], scale: 1.05, kind: 'broadleaf' },
  { position: [-14.5, 9], scale: 0.95, kind: 'conifer' },
  { position: [15.5, 8], scale: 1.1, kind: 'conifer' },
  { position: [-5.5, -17], scale: 0.9, kind: 'broadleaf' },
  { position: [8, -16.5], scale: 1, kind: 'conifer' },
];

export function SceneEnvironment({
  plotRadius = 30,
  drivewayX = 0,
}: SceneEnvironmentProps) {
  return (
    <>
      <Sky
        distance={450000}
        sunPosition={[20, 26, 10]}
        inclination={0.52}
        azimuth={0.22}
        mieCoefficient={0.005}
        mieDirectionalG={0.82}
        rayleigh={0.5}
        turbidity={7}
      />

      <Clouds limit={80} texture="/scene/cloud.png">
        <Cloud
          seed={4}
          opacity={0.24}
          speed={0.14}
          bounds={[16, 3, 6]}
          volume={9}
          segments={24}
          position={[-10, 16, -16]}
        />
        <Cloud
          seed={9}
          opacity={0.18}
          speed={0.1}
          bounds={[12, 3, 5]}
          volume={7}
          segments={18}
          position={[13, 18, -20]}
        />
      </Clouds>

      <Ground plotRadius={plotRadius} drivewayX={drivewayX} />

      {TREES.map((tree, index) => (
        <Tree
          key={index}
          position={[tree.position[0], 0, tree.position[1]]}
          scale={tree.scale}
          kind={tree.kind}
        />
      ))}

    </>
  );
}

function useLawnMaterial() {
  return useMemo(() => {
    if (typeof document === 'undefined') {
      return new THREE.MeshStandardMaterial({ color: '#6a7a52', roughness: 1 });
    }

    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return new THREE.MeshStandardMaterial({ color: '#6a7a52', roughness: 1 });
    }

    ctx.fillStyle = '#667552';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 9000; i += 1) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const tone = 78 + Math.floor(Math.random() * 46);
      ctx.fillStyle = `rgba(${tone - 18}, ${tone}, ${tone - 36}, 0.55)`;
      ctx.fillRect(x, y, 2, 4);
    }

    const map = new THREE.CanvasTexture(canvas);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(16, 16);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;

    return new THREE.MeshStandardMaterial({ map, roughness: 1, metalness: 0 });
  }, []);
}

function Ground({ plotRadius, drivewayX }: { plotRadius: number; drivewayX: number }) {
  const lawn = useLawnMaterial();

  return (
    <group>
      {/* Газон участка */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow material={lawn}>
        <circleGeometry args={[plotRadius, 72]} />
      </mesh>

      {/* Тёмный подлесок по краю участка */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <ringGeometry args={[plotRadius - 5, plotRadius + 12, 72]} />
        <meshStandardMaterial color="#3a4634" roughness={1} />
      </mesh>

      {/* Отмостка вокруг дома */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} receiveShadow>
        <ringGeometry args={[0, 9.4, 4, 1, Math.PI / 4, Math.PI * 2]} />
        <meshStandardMaterial color="#a8a29e" roughness={0.92} />
      </mesh>

      {/* Подъездная площадка перед воротами */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[drivewayX, 0.02, 11]} receiveShadow>
        <planeGeometry args={[7.2, 14]} />
        <meshStandardMaterial color="#9ca3af" roughness={0.88} />
      </mesh>
      {/* Швы бетонных плит */}
      {Array.from({ length: 6 }).map((_, index) => (
        <mesh
          key={index}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[drivewayX, 0.023, 6 + index * 2.1]}
          receiveShadow
        >
          <planeGeometry args={[7.2, 0.06]} />
          <meshStandardMaterial color="#7e848c" roughness={0.9} />
        </mesh>
      ))}

      {/* Пешеходная дорожка к входу */}
      {Array.from({ length: 7 }).map((_, index) => (
        <mesh
          key={index}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.024, 8.4 + index * 0.95]}
          receiveShadow
        >
          <planeGeometry args={[1.6, 0.72]} />
          <meshStandardMaterial color="#d6d3d1" roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
}

function Tree({
  position,
  scale,
  kind,
}: {
  position: [number, number, number];
  scale: number;
  kind: 'conifer' | 'broadleaf';
}) {
  const broadleaf = [
    { position: [0, 3.2, 0] as const, radius: 1.4, color: '#3d5636' },
    { position: [0.8, 3.5, 0.25] as const, radius: 1.02, color: '#4a6540' },
    { position: [-0.72, 3.4, -0.18] as const, radius: 0.98, color: '#31462c' },
    { position: [0.08, 4.35, -0.32] as const, radius: 0.88, color: '#536e48' },
  ];

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.35, 0]} castShadow>
        <cylinderGeometry args={[0.11, 0.2, 2.7, 8]} />
        <meshStandardMaterial color="#5a4638" roughness={0.92} />
      </mesh>

      {kind === 'conifer' ? (
        <>
          <mesh position={[0, 2.7, 0]} castShadow>
            <coneGeometry args={[1.45, 2.2, 16]} />
            <meshStandardMaterial color="#2d4630" roughness={0.9} />
          </mesh>
          <mesh position={[0, 3.85, 0]} castShadow>
            <coneGeometry args={[1.1, 1.9, 16]} />
            <meshStandardMaterial color="#36543a" roughness={0.9} />
          </mesh>
          <mesh position={[0, 4.85, 0]} castShadow>
            <coneGeometry args={[0.7, 1.45, 16]} />
            <meshStandardMaterial color="#426446" roughness={0.9} />
          </mesh>
        </>
      ) : (
        broadleaf.map((blob) => (
          <mesh
            key={`${blob.color}-${blob.radius}`}
            position={[...blob.position]}
            scale={[1.2, 0.72, 1.05]}
            castShadow
          >
            <sphereGeometry args={[blob.radius, 18, 14]} />
            <meshStandardMaterial color={blob.color} roughness={0.92} />
          </mesh>
        ))
      )}
    </group>
  );
}

export function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.22} />
      <hemisphereLight args={['#d5e4f5', '#4a5a38', 0.38]} />
      <directionalLight
        castShadow
        position={[18, 24, 12]}
        intensity={2.45}
        color="#fff4e0"
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={70}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={24}
        shadow-camera-bottom={-16}
        shadow-normalBias={0.03}
        shadow-bias={-0.0002}
      />
      {/* Заполняющий свет с теневой стороны */}
      <directionalLight position={[-14, 9, -10]} intensity={0.35} color="#c7dcff" />
    </>
  );
}
