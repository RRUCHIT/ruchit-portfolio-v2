import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';

function SkillNode({ skill, position, primaryColor, secondaryColor }) {
  const [hovered, setHovered] = useState(false);
  const color = skill.color || primaryColor;
  return (
    <group position={position}>
      <mesh onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }} onPointerOut={() => setHovered(false)} scale={hovered ? 1.35 : 1}>
        <sphereGeometry args={[0.24, 24, 24]} />
        <meshStandardMaterial color={color} emissive={skill.color || secondaryColor} emissiveIntensity={hovered ? 0.55 : 0.2} roughness={0.25} metalness={0.4} />
      </mesh>
      <Html distanceFactor={8} center style={{ pointerEvents: 'none' }}>
        <div className={`px-2 py-0.5 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all ${hovered ? 'bg-slate-900 text-white shadow-lg scale-105' : 'bg-white/90 text-slate-800 border border-slate-200 shadow-sm'}`}>
          {skill.name}{hovered ? ` · ${skill.level}%` : ''}
        </div>
      </Html>
    </group>
  );
}

function OrbitCluster({ skills, primaryColor, secondaryColor }) {
  const clusterRef = useRef();
  const nodes = useMemo(() => {
    const subset = skills.slice(0, 12);
    return subset.map((skill, idx) => {
      const phi = Math.acos(-1 + (2 * idx) / subset.length);
      const theta = Math.sqrt(subset.length * Math.PI) * phi;
      const r = 2.05;
      return { skill, position: [r * Math.cos(theta) * Math.sin(phi), r * Math.sin(theta) * Math.sin(phi), r * Math.cos(phi)] };
    });
  }, [skills]);

  useFrame((_, delta) => { if (clusterRef.current) clusterRef.current.rotation.y += delta * 0.18; });

  return (
    <group ref={clusterRef}>
      <mesh><icosahedronGeometry args={[0.62, 1]} /><meshStandardMaterial color={primaryColor} wireframe transparent opacity={0.45} /></mesh>
      {nodes.map(({ skill, position }) => <SkillNode key={skill._id || skill.name} skill={skill} position={position} primaryColor={primaryColor} secondaryColor={secondaryColor} />)}
    </group>
  );
}

export default function SkillsOrbit({ skills = [], primaryColor = '#285D82', secondaryColor = '#A85F2D' }) {
  return (
    <div className="w-full h-80 sm:h-96 glass-card rounded-2xl overflow-hidden relative">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.4], fov: 45 }}>
        <ambientLight intensity={0.8} /><directionalLight position={[5, 5, 5]} intensity={1} />
        <OrbitCluster skills={skills} primaryColor={primaryColor} secondaryColor={secondaryColor} /><OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
      <p className="absolute bottom-3 left-0 right-0 text-center text-[11px] text-muted pointer-events-none">Drag to rotate · Hover nodes to inspect proficiency</p>
    </div>
  );
}
