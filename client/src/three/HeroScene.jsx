import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, MeshTransmissionMaterial, Torus } from '@react-three/drei';
import * as THREE from 'three';

function FloatingSculpture({ primaryColor, secondaryColor }) {
  const groupRef = useRef();
  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.22;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, state.pointer.y * 0.22, 0.05);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -state.pointer.x * 0.18, 0.05);
    const scrollRatio = Math.min(1, window.scrollY / 900);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, scrollRatio * -0.8, 0.05);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.35} floatIntensity={0.6}>
        <mesh castShadow>
          <icosahedronGeometry args={[1.15, 0]} />
          <MeshTransmissionMaterial backside samples={4} thickness={0.45} roughness={0.12} transmission={0.92} ior={1.45} chromaticAberration={0.04} color="#e0f2fe" />
        </mesh>
        <mesh scale={0.55}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={primaryColor} emissive={secondaryColor} emissiveIntensity={0.35} roughness={0.2} metalness={0.6} />
        </mesh>
        <Torus args={[1.65, 0.035, 16, 80]} rotation={[Math.PI / 3, 0.4, 0]}>
          <meshStandardMaterial color={primaryColor} metalness={0.5} roughness={0.25} />
        </Torus>
        <Torus args={[2.0, 0.025, 16, 80]} rotation={[-Math.PI / 4, -0.3, 0.2]}>
          <meshStandardMaterial color={secondaryColor} metalness={0.4} roughness={0.3} />
        </Torus>
      </Float>
    </group>
  );
}

export default function HeroScene({ primaryColor = '#2563EB', secondaryColor = '#38BDF8' }) {
  return (
    <div className="w-full aspect-square max-w-md mx-auto rounded-2xl overflow-hidden glass-card">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.2], fov: 42 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 6, 4]} intensity={1.2} />
        <pointLight position={[-4, -3, 3]} intensity={0.7} color={secondaryColor} />
        <FloatingSculpture primaryColor={primaryColor} secondaryColor={secondaryColor} />
        <ContactShadows position={[0, -2.1, 0]} opacity={0.25} scale={8} blur={2.4} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
