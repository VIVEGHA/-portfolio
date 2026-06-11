import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { Starfield } from "./Starfield";
import { FloatingShapes } from "./FloatingShapes";

/** Camera moves forward on Z-axis as the user scrolls */
const ScrollCamera = ({ scrollProgress, totalSections }) => {
  const targetZ = useRef(5);

  useFrame((state) => {
    // Total travel distance: from z=5 down to z = -((sections-1) * 10)
    const travel = (totalSections - 1) * 10;
    const desiredZ = 5 - scrollProgress.current * travel;
    targetZ.current += (desiredZ - targetZ.current) * 0.08;

    state.camera.position.z = targetZ.current;
    // subtle parallax based on mouse
    const mx = state.mouse.x * 0.4;
    const my = state.mouse.y * 0.25;
    state.camera.position.x += (mx - state.camera.position.x) * 0.04;
    state.camera.position.y += (my - state.camera.position.y) * 0.04;
    state.camera.lookAt(0, 0, targetZ.current - 5);
  });

  return null;
};

export const CanvasScene = ({ scrollProgress, totalSections }) => {
  return (
    <Canvas
      className="!fixed inset-0"
      camera={{ position: [0, 0, 5], fov: 60, near: 0.1, far: 200 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["#04060f"]} />
      <fog attach="fog" args={["#04060f", 8, 55]} />

      <ambientLight intensity={0.35} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#22d3ee" />
      <pointLight position={[-10, -5, -20]} intensity={0.6} color="#a855f7" />

      <Suspense fallback={null}>
        <Starfield count={1400} depth={(totalSections + 1) * 12} />
        <FloatingShapes />
      </Suspense>

      <ScrollCamera scrollProgress={scrollProgress} totalSections={totalSections} />
    </Canvas>
  );
};
