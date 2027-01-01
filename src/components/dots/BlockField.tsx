import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, type RefObject } from "react";
import * as THREE from "three";
import { shapes } from "./shapes";

const parts = shapes.home();

interface BlockShapesProps {
  groupRef: React.RefObject<THREE.Group>;
  lastPosition: RefObject<{ x: number; y: number } | null>;
}

function BlockShapes({ groupRef, lastPosition }: BlockShapesProps) {
  useFrame((_, delta) => {
    if (lastPosition.current === null) {
      groupRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <group ref={groupRef} scale={2.4}>
      {parts.map(({ geometry, highlight }, i) => (
        <mesh key={i} geometry={geometry}>
          <meshStandardMaterial
            color={highlight ? "orange" : "white"}
            metalness={0.5}
            roughness={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function BlockField() {
  const groupRef = useRef<THREE.Group>(null!);
  const lastPosition = useRef<{ x: number; y: number } | null>(null);

  return (
    <Canvas
      camera={{ position: [0, 4, 8.4] }}
      className="cursor-grab active:cursor-grabbing"
      style={{ touchAction: "pan-y" }}
      onPointerDown={(e) => {
        lastPosition.current = { x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (lastPosition.current !== null) {
          const { rotation } = groupRef.current;
          rotation.y += (e.clientX - lastPosition.current.x) * 0.01;
          rotation.x = THREE.MathUtils.clamp(
            rotation.x + (e.clientY - lastPosition.current.y) * 0.01,
            -1,
            1,
          );
          lastPosition.current = { x: e.clientX, y: e.clientY };
        }
      }}
      onLostPointerCapture={() => (lastPosition.current = null)}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[1, 3, 2]} intensity={2} />
      <BlockShapes groupRef={groupRef} lastPosition={lastPosition} />
    </Canvas>
  );
}
