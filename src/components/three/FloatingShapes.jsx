import { Float } from "@react-three/drei";
import * as THREE from "three";

const Shape = ({ position, color, shape = "icosahedron", scale = 1 }) => {
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh position={position} scale={scale}>
        {shape === "torus" && <torusGeometry args={[0.7, 0.22, 16, 64]} />}
        {shape === "icosahedron" && <icosahedronGeometry args={[0.8, 0]} />}
        {shape === "octahedron" && <octahedronGeometry args={[0.85, 0]} />}
        {shape === "box" && <boxGeometry args={[1, 1, 1]} />}
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          metalness={0.6}
          roughness={0.25}
          wireframe
        />
      </mesh>
    </Float>
  );
};

/** Decorative shapes placed at depths matching each scroll level */
export const FloatingShapes = () => {
  return (
    <group>
      {/* Landing depth 0 */}
      <Shape position={[-4, 1.2, -2]} color="#22d3ee" shape="icosahedron" scale={1.1} />
      <Shape position={[4.5, -1.5, -3]} color="#a855f7" shape="torus" scale={0.9} />

      {/* About depth ~ -10 */}
      <Shape position={[-5, 0.5, -11]} color="#22d3ee" shape="octahedron" scale={1.2} />
      <Shape position={[5, 1.8, -12]} color="#a855f7" shape="icosahedron" scale={0.8} />

      {/* Skills depth ~ -20 */}
      <Shape position={[-4.5, -2, -21]} color="#a855f7" shape="torus" scale={0.7} />
      <Shape position={[4.5, 2.2, -22]} color="#22d3ee" shape="box" scale={0.6} />

      {/* Projects depth ~ -30 */}
      <Shape position={[-5.5, 1.5, -31]} color="#22d3ee" shape="icosahedron" scale={1} />
      <Shape position={[5.2, -1.8, -32]} color="#a855f7" shape="octahedron" scale={0.9} />

      {/* Contact depth ~ -40 */}
      <Shape position={[-4, -0.5, -41]} color="#a855f7" shape="torus" scale={0.8} />
      <Shape position={[4, 1, -42]} color="#22d3ee" shape="icosahedron" scale={0.7} />
    </group>
  );
};
