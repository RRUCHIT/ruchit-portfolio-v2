import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float, Line, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import HeroSceneDetails from '../components/public/HeroSceneDetails';

const codeLines = [
  [-0.62, 0.48, 0.42, '#a78bfa'],
  [-0.52, 0.27, 0.84, '#38bdf8'],
  [-0.4, 0.06, 0.58, '#86efac'],
  [-0.52, -0.15, 0.93, '#64748b'],
  [-0.4, -0.36, 0.72, '#a78bfa'],
];

function CodeEditor({ primaryColor, secondaryColor }) {
  const editorRef = useRef();

  useFrame((state) => {
    if (!editorRef.current) return;
    editorRef.current.rotation.y = THREE.MathUtils.lerp(editorRef.current.rotation.y, state.pointer.x * 0.08, 0.04);
    editorRef.current.rotation.x = THREE.MathUtils.lerp(editorRef.current.rotation.x, -0.06 + state.pointer.y * 0.04, 0.04);
  });

  return (
    <group ref={editorRef} scale={0.83}>
      <RoundedBox args={[2.4, 1.62, 0.14]} radius={0.11} smoothness={4} position={[0, 0.12, 0]}>
        <meshStandardMaterial color="#111827" metalness={0.35} roughness={0.34} />
      </RoundedBox>
      <mesh position={[0, 0.12, 0.076]}>
        <planeGeometry args={[2.24, 1.45]} />
        <meshBasicMaterial color="#0b1220" />
      </mesh>
      <mesh position={[0, 0.79, 0.09]}>
        <boxGeometry args={[2.24, 0.11, 0.02]} />
        <meshBasicMaterial color="#1e293b" />
      </mesh>
      {['#f87171', '#fbbf24', '#34d399'].map((color, index) => (
        <mesh key={color} position={[-0.99 + index * 0.1, 0.79, 0.11]}>
          <sphereGeometry args={[0.025, 12, 12]} />
          <meshBasicMaterial color={color} />
        </mesh>
      ))}
      <mesh position={[-0.99, 0.08, 0.095]}>
        <boxGeometry args={[0.25, 1.2, 0.015]} />
        <meshBasicMaterial color="#111d31" />
      </mesh>
      {codeLines.map(([x, y, width, color], index) => (
        <mesh key={index} position={[x + width / 2, y, 0.1]}>
          <boxGeometry args={[width, 0.035, 0.015]} />
          <meshBasicMaterial color={index === 0 ? primaryColor : index === 1 ? secondaryColor : color} />
        </mesh>
      ))}
      <RoundedBox args={[2.75, 0.13, 0.78]} radius={0.055} smoothness={3} position={[0, -0.76, 0.28]}>
        <meshStandardMaterial color="#cbd5e1" metalness={0.32} roughness={0.38} />
      </RoundedBox>
      <RoundedBox args={[0.52, 0.018, 0.24]} radius={0.02} smoothness={2} position={[0, -0.688, 0.35]}>
        <meshStandardMaterial color="#94a3b8" metalness={0.18} roughness={0.5} />
      </RoundedBox>
    </group>
  );
}

function DatabaseProp({ color }) {
  return (
    <Float speed={1.3} rotationIntensity={0.08} floatIntensity={0.16}>
      <group position={[-1.48, 0.92, -0.25]} scale={0.62} rotation={[0.08, -0.2, -0.08]}>
        {[-0.2, 0, 0.2].map((y) => (
          <mesh key={y} position={[0, y, 0]}>
            <cylinderGeometry args={[0.32, 0.32, 0.16, 28]} />
            <meshStandardMaterial color={color} metalness={0.42} roughness={0.32} />
          </mesh>
        ))}
        {[-0.28, -0.08, 0.12, 0.28].map((y) => (
          <mesh key={y} position={[0, y, 0]}>
            <torusGeometry args={[0.32, 0.018, 8, 28]} />
            <meshStandardMaterial color="#e0f2fe" metalness={0.2} roughness={0.4} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function SecurityProp({ color }) {
  return (
    <Float speed={1.1} rotationIntensity={0.1} floatIntensity={0.18}>
      <group position={[1.48, 0.9, -0.2]} scale={0.68} rotation={[0.06, 0.25, 0.12]}>
        <mesh>
          <icosahedronGeometry args={[0.4, 0]} />
          <meshStandardMaterial color={color} wireframe transparent opacity={0.7} />
        </mesh>
        <mesh position={[0, -0.02, 0.3]}>
          <boxGeometry args={[0.23, 0.2, 0.08]} />
          <meshStandardMaterial color="#f8fafc" metalness={0.22} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.08, 0.3]}>
          <torusGeometry args={[0.075, 0.025, 8, 18, Math.PI]} />
          <meshStandardMaterial color="#f8fafc" metalness={0.22} roughness={0.4} />
        </mesh>
      </group>
    </Float>
  );
}

function NetworkProp({ color }) {
  const points = [
    [-1.52, -0.78, -0.1],
    [-1.16, -1.02, -0.1],
    [-1.29, -0.55, -0.1],
    [-0.94, -0.76, -0.1],
  ];

  return (
    <Float speed={1.4} rotationIntensity={0.06} floatIntensity={0.12}>
      <group>
        <Line points={[points[0], points[1], points[3], points[2], points[0]]} color={color} lineWidth={1.5} transparent opacity={0.55} />
        <Line points={[points[0], points[3]]} color={color} lineWidth={1} transparent opacity={0.35} />
        {points.map((position, index) => (
          <mesh key={index} position={position}>
            <sphereGeometry args={[0.055, 14, 14]} />
            <meshStandardMaterial color={index === 1 ? '#fbbf24' : color} emissive={color} emissiveIntensity={0.15} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function ProjectProp({ color }) {
  return (
    <Float speed={1.15} rotationIntensity={0.08} floatIntensity={0.14}>
      <group position={[1.45, -0.92, -0.25]} rotation={[0.12, -0.24, -0.1]} scale={0.58}>
        <RoundedBox args={[0.82, 0.62, 0.09]} radius={0.06} smoothness={3}>
          <meshStandardMaterial color="#f8fafc" metalness={0.12} roughness={0.46} />
        </RoundedBox>
        <mesh position={[-0.12, 0.14, 0.055]}>
          <boxGeometry args={[0.45, 0.045, 0.015]} />
          <meshBasicMaterial color={color} />
        </mesh>
        <mesh position={[-0.06, 0.02, 0.055]}>
          <boxGeometry args={[0.58, 0.035, 0.015]} />
          <meshBasicMaterial color="#94a3b8" />
        </mesh>
        <mesh position={[-0.12, -0.09, 0.055]}>
          <boxGeometry args={[0.45, 0.035, 0.015]} />
          <meshBasicMaterial color="#cbd5e1" />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroScene({ primaryColor = '#2563EB', secondaryColor = '#38BDF8', name = 'Ruchit' }) {
  return (
    <div className="hero-scene relative w-full aspect-square max-w-md mx-auto">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.8], fov: 42 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }} aria-hidden="true">
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 5, 5]} intensity={1.25} />
        <pointLight position={[-3, -2, 2]} intensity={0.65} color={secondaryColor} />
        <Float speed={1.15} rotationIntensity={0.035} floatIntensity={0.11}>
          <CodeEditor primaryColor={primaryColor} secondaryColor={secondaryColor} />
        </Float>
        <DatabaseProp color={primaryColor} />
        <SecurityProp color={secondaryColor} />
        <NetworkProp color={primaryColor} />
        <ProjectProp color={secondaryColor} />
        <ContactShadows position={[0, -1.35, -0.3]} opacity={0.12} scale={5.5} blur={3} />
      </Canvas>
      <HeroSceneDetails name={name} />
    </div>
  );
}
