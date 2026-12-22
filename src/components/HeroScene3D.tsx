import React, { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, MeshDistortMaterial, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Custom lathed 3D Smart Fuel Droplet + glowing Sage Location Pin + Orbital Highway Rings.
 * Uses 100% procedural studio Lightformers (zero external CDN HDR fetches) so it never fails or disappears.
 */
const DropletAssembly: React.FC = () => {
  const rootRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const beacon1Ref = useRef<THREE.Mesh>(null);
  const beacon2Ref = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const dropletGeometry = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * Math.PI;
      const r = Math.sin(angle) * Math.pow(1 - t * 0.55, 0.85) * 1.18;
      const y = -Math.cos(angle) * 1.48 + (t > 0.5 ? Math.pow((t - 0.5) * 2, 2.2) * 0.42 : 0);
      pts.push(new THREE.Vector2(Math.max(0.001, r), y));
    }
    const geo = new THREE.LatheGeometry(pts, 64);
    geo.computeVertexNormals();
    return geo;
  }, []);

  const shellGeometry = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * Math.PI;
      const r = Math.sin(angle) * Math.pow(1 - t * 0.55, 0.85) * 1.24;
      const y = -Math.cos(angle) * 1.54 + (t > 0.5 ? Math.pow((t - 0.5) * 2, 2.2) * 0.45 : 0);
      pts.push(new THREE.Vector2(Math.max(0.001, r), y));
    }
    return new THREE.LatheGeometry(pts, 28);
  }, []);

  const stationNodes = useMemo(
    () => [
      { pos: [2.85, 0.7, -0.5] as [number, number, number], color: '#9CC17E', size: 0.11 },
      { pos: [-2.6, 1.1, -0.8] as [number, number, number], color: '#F3C167', size: 0.095 },
      { pos: [2.1, -1.35, 0.65] as [number, number, number], color: '#60A5FA', size: 0.09 },
      { pos: [-2.35, -0.95, 0.8] as [number, number, number], color: '#9CC17E', size: 0.105 },
      { pos: [0.4, 2.25, -1.2] as [number, number, number], color: '#A78BFA', size: 0.085 },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scrollRatio = Math.min(1.4, window.scrollY / Math.max(window.innerHeight, 1));

    if (rootRef.current) {
      const targetRotY = state.pointer.x * 0.55 + t * 0.22 + scrollRatio * 1.4;
      const targetRotX = -state.pointer.y * 0.32 + scrollRatio * 0.35;
      const targetY = -scrollRatio * 1.25;
      const targetZ = -scrollRatio * 1.8;

      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, delta * 3.5);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, delta * 3.5);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, delta * 4);
      rootRef.current.position.z = THREE.MathUtils.lerp(rootRef.current.position.z, targetZ, delta * 4);
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.25;
    if (ring2Ref.current) ring2Ref.current.rotation.z = -t * 0.19;
    if (ring3Ref.current) ring3Ref.current.rotation.y = t * 0.16;

    if (beacon1Ref.current) {
      const a = t * 0.9;
      beacon1Ref.current.position.set(Math.cos(a) * 2.35, Math.sin(a) * 2.35 * 0.32, Math.sin(a) * 2.35 * 0.92);
    }
    if (beacon2Ref.current) {
      const a = -t * 0.65 + 1.8;
      beacon2Ref.current.position.set(Math.cos(a) * 2.9, Math.sin(a) * 1.2, Math.sin(a) * 2.4);
    }
    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 2.4) * 0.08;
      coreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={rootRef} position={[0, 0.05, 0]}>
      <Float speed={1.8} rotationIntensity={0.22} floatIntensity={0.45}>
        {/* Main obsidian-glass sculpted droplet */}
        <mesh geometry={dropletGeometry} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#19282C"
            metalness={0.62}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            reflectivity={1}
            transmission={0.22}
            thickness={1.4}
            ior={1.45}
            envMapIntensity={1.8}
          />
        </mesh>

        {/* Precision technical wireframe halo */}
        <mesh geometry={shellGeometry}>
          <meshBasicMaterial color="#9CC17E" wireframe transparent opacity={0.14} />
        </mesh>

        {/* Glowing Sage Location-Pin Core inside/front of the droplet */}
        <mesh ref={coreRef} position={[0, 0.12, 0.92]}>
          <sphereGeometry args={[0.21, 32, 32]} />
          <MeshDistortMaterial
            color="#9CC17E"
            emissive="#7B9468"
            emissiveIntensity={1.9}
            distort={0.16}
            speed={2.2}
            roughness={0.2}
          />
        </mesh>

        {/* 3D Road-Lane Markings embedded on the droplet face */}
        <group position={[0, -0.58, 1.02]}>
          <mesh position={[-0.3, 0, 0]}>
            <boxGeometry args={[0.09, 0.44, 0.07]} />
            <meshStandardMaterial color="#E8EAE3" emissive="#E8EAE3" emissiveIntensity={0.55} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.07, 0.04]}>
            <boxGeometry args={[0.095, 0.32, 0.07]} />
            <meshStandardMaterial color="#9CC17E" emissive="#9CC17E" emissiveIntensity={1.2} roughness={0.2} />
          </mesh>
          <mesh position={[0.3, 0, 0]}>
            <boxGeometry args={[0.09, 0.44, 0.07]} />
            <meshStandardMaterial color="#E8EAE3" emissive="#E8EAE3" emissiveIntensity={0.55} roughness={0.2} />
          </mesh>
        </group>

        {/* Orbital Highway Ring 1 — Sage */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.35, 0]}>
          <torusGeometry args={[2.35, 0.018, 16, 120]} />
          <meshStandardMaterial color="#9CC17E" emissive="#9CC17E" emissiveIntensity={1.0} transparent opacity={0.72} />
        </mesh>

        {/* Orbital Highway Ring 2 — Amber */}
        <mesh ref={ring2Ref} rotation={[Math.PI / 1.9, -0.52, 0.25]}>
          <torusGeometry args={[2.9, 0.014, 16, 120]} />
          <meshStandardMaterial color="#E6A445" emissive="#E6A445" emissiveIntensity={0.95} transparent opacity={0.56} />
        </mesh>

        {/* Orbital Highway Ring 3 — Subtle Outer Radar */}
        <mesh ref={ring3Ref} rotation={[Math.PI / 3.2, 0.9, 0.4]}>
          <torusGeometry args={[3.45, 0.009, 12, 120]} />
          <meshBasicMaterial color="#60A5FA" transparent opacity={0.28} />
        </mesh>

        {/* Live Moving Telemetry Beacons */}
        <mesh ref={beacon1Ref}>
          <sphereGeometry args={[0.09, 20, 20]} />
          <meshStandardMaterial color="#9CC17E" emissive="#9CC17E" emissiveIntensity={2.8} />
        </mesh>
        <mesh ref={beacon2Ref}>
          <sphereGeometry args={[0.08, 20, 20]} />
          <meshStandardMaterial color="#F3C167" emissive="#E6A445" emissiveIntensity={2.6} />
        </mesh>

        {/* Floating Station Nodes */}
        {stationNodes.map((n, idx) => (
          <mesh key={idx} position={n.pos}>
            <octahedronGeometry args={[n.size, 0]} />
            <meshStandardMaterial color={n.color} emissive={n.color} emissiveIntensity={1.5} roughness={0.25} />
          </mesh>
        ))}
      </Float>
    </group>
  );
};

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export const HeroScene3D: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      <WebGLErrorBoundary>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.1, 7.2], fov: 42 }}
          eventSource={typeof document !== 'undefined' ? document.body : undefined}
          eventPrefix="client"
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.65} />
          <directionalLight position={[6, 8, 6]} intensity={2.2} color="#F7F8F5" />
          <pointLight position={[-5, 2, 4]} intensity={3.2} color="#9CC17E" distance={16} />
          <pointLight position={[5, -3, 3]} intensity={2.4} color="#E6A445" distance={14} />
          <spotLight position={[0, 7, 3]} angle={0.5} penumbra={1} intensity={1.8} color="#DCE7F3" />

          {/* 100% local procedural studio reflections (never relies on external CDN HDRs) */}
          <Environment resolution={256}>
            <group rotation={[-Math.PI / 3, 0, 1]}>
              <Lightformer form="circle" intensity={3.5} rotation-x={Math.PI / 2} position={[0, 5, -4]} scale={4} color="#FAFBF8" />
              <Lightformer form="rect" intensity={2.5} rotation-y={Math.PI / 2} position={[-6, 1, 2]} scale={[8, 3, 1]} color="#9CC17E" />
              <Lightformer form="rect" intensity={2.2} rotation-y={-Math.PI / 2} position={[6, -1, 2]} scale={[8, 3, 1]} color="#E6A445" />
              <Lightformer form="ring" intensity={1.8} rotation-y={Math.PI / 2} position={[0, -5, 0]} scale={6} color="#60A5FA" />
            </group>
          </Environment>

          <Suspense fallback={null}>
            <DropletAssembly />
            <Sparkles
              count={85}
              scale={[11, 7, 6]}
              size={2.2}
              speed={0.35}
              opacity={0.5}
              color="#9CC17E"
            />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};
