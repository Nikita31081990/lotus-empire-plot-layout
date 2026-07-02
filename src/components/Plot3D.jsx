// src/components/Plot3D.jsx

import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import * as THREE from "three";

import layoutMap from "../assets/final.webp";

function Ground() {
  const texture = useLoader(THREE.TextureLoader, layoutMap);

  texture.flipY = false;

  return (
    <mesh rotation={[-Math.PI / 2, Math.PI, Math.PI]}>
      <planeGeometry args={[150, 100]} />

      <meshBasicMaterial map={texture} side={THREE.DoubleSide} />
    </mesh>
  );
}

export default function Plot3D() {
  const isMobile = window.innerWidth < 768;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
      }}
    >
      <Canvas
        camera={{
          position: isMobile ? [0, 100, 100] : [0, 120, 120],

          fov: isMobile ? 60 : 45,
        }}
      >
        <ambientLight intensity={1} />

        <OrbitControls
          enableZoom
          enableRotate
          enablePan
          minDistance={40}
          maxDistance={200}
          maxPolarAngle={Math.PI / 2.2}
        />

        <Ground />
      </Canvas>
    </div>
  );
}
