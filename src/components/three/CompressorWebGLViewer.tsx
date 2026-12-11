"use client";

import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";

const EXPLOSION_VECTORS: Record<string, [number, number, number]> = {
  Housing_Top_Bolts: [0, 0.72, 0],
  Housing_Top_Cover: [0, 0.56, 0],
  Housing_Side_Shroud_Front: [0, -0.06, 0.65],
  Housing_Side_Shroud_Rear: [0, 0, -0.58],
  Housing_Coupling_Guard: [0, 0.44, 0],
  Housing_Left_EndCap: [-0.45, 0, 0],
  Housing_Left_Bolts: [-0.6, 0, 0],
  Housing_Bottom_Sump: [0, -0.16, 0],
  Housing_Motor_BoxLid: [0.7, 0.32, 0],
  Housing_Motor_FanCowl: [0.95, 0, 0],
  Compressor_Front_Shell: [0, 0.42, 0.36],
  Motor_Outer_Housing: [0.7, 0, 0],
  Motor_DriveEnd_Bell: [0.22, 0, 0],
  Internal_Valve_Retainers: [0, 0.38, 0],
  Internal_Valve_Springs: [0, 0.28, 0],
  Internal_Valve_Plate: [0, 0.19, 0],
  Internal_Gasket_Top: [0, 0.11, 0],
  Internal_Gasket_Left: [-0.3, 0, 0],
  Internal_Bearing_Front_Races: [-0.18, 0, 0],
  Internal_Bearing_Front_Cage: [-0.18, 0, 0],
  Internal_Rotor_Male: [0, 0.22, 0.09],
  Internal_Rotor_Female: [0, 0.22, -0.09],
  Internal_Bearing_Rear_Races: [0.08, 0, 0],
  Internal_Bearing_Rear_Cage: [0.08, 0, 0],
  Internal_Shaft_Coupling: [0.12, 0.11, 0],
  Internal_Motor_Rotor: [0.28, 0, 0],
  Internal_Motor_Copper_Windings: [0.42, 0.08, 0],
  Internal_Motor_Stator_Iron: [0.42, 0.08, 0],
  Internal_Motor_Fan: [0.76, 0, 0],
};

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function CompressorModel({
  explosion = 0,
  autoRotate = false,
}: {
  explosion: number;
  autoRotate: boolean;
}) {
  const gltf = useGLTF("/assets/models/shacoolease-compressor.glb", "/draco/");
  const groupRef = useRef<THREE.Group>(null);
  const smoothExplosion = useRef(explosion);

  const { clonedScene, restPositions } = useMemo(() => {
    const clone = gltf.scene.clone(true);
    const map = new Map<string, THREE.Vector3>();
    clone.traverse((child) => {
      if (child instanceof THREE.Object3D && child.name) {
        map.set(child.name, child.position.clone());
      }
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    return { clonedScene: clone, restPositions: map };
  }, [gltf.scene]);

  useFrame((_, delta) => {
    smoothExplosion.current = THREE.MathUtils.lerp(
      smoothExplosion.current,
      explosion,
      Math.min(1, delta * 5.5)
    );

    clonedScene.traverse((child) => {
      const vec = EXPLOSION_VECTORS[child.name];
      const base = restPositions.get(child.name);
      if (vec && base) {
        // Blender exports Y-up into GLTF (+Y is up, +Z is forward), matching vector mapping above
        child.position.set(
          base.x + vec[0] * smoothExplosion.current,
          base.y + vec[1] * smoothExplosion.current,
          base.z + vec[2] * smoothExplosion.current
        );
      }
    });

    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.68, 0]}>
      <primitive object={clonedScene} />
    </group>
  );
}

export interface CompressorWebGLViewerProps {
  explosion?: number;
  autoRotate?: boolean;
  interactiveOrbit?: boolean;
  className?: string;
  fallbackImage?: string;
  fallbackAlt?: string;
}

export function CompressorWebGLViewer({
  explosion = 0,
  autoRotate = false,
  interactiveOrbit = true,
  className = "",
  fallbackImage = "/assets/images/equipment/compressor-exploded.webp",
  fallbackAlt = "Interactive 3D view of the SHA CoolEase LTD refrigeration compressor skid",
}: CompressorWebGLViewerProps) {
  const webglSupported = useWebGLSupport();
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const fallback = (
    <div className="relative h-full w-full bg-charcoal">
      <Image
        src={fallbackImage}
        alt={fallbackAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 60vw"
        className="object-contain"
      />
    </div>
  );

  if (!webglSupported) {
    return <div className={`relative h-full w-full ${className}`}>{fallback}</div>;
  }

  return (
    <div
      ref={containerRef}
      data-cursor="Drag"
      className={`relative h-full w-full bg-charcoal ${className}`}
    >
      <WebGLErrorBoundary fallback={fallback}>
        <Canvas
          dpr={[1, 1.75]}
          frameloop={inView ? "always" : "never"}
          camera={{ position: [2.65, 1.55, 3.25], fov: 38, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
          }}
          aria-label={fallbackAlt}
        >
          <color attach="background" args={["#090d12"]} />
          <ambientLight intensity={0.45} color="#d4d4d4" />
          <directionalLight position={[4, 6, 4]} intensity={2.2} color="#f5f5f5" />
          <directionalLight position={[-5, 3, -3]} intensity={1.4} color="#d4d4d4" />
          <spotLight
            position={[0, 4.5, -4.5]}
            angle={0.45}
            penumbra={0.8}
            intensity={3.0}
            color="#f5f5f5"
          />
          <Suspense fallback={null}>
            <CompressorModel explosion={explosion} autoRotate={autoRotate && !reducedMotion} />
            <Environment resolution={128} frames={1}>
              <Lightformer
                form="rect"
                intensity={2.2}
                color="#f5f5f5"
                position={[0, 4, -4]}
                scale={[6, 3, 1]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={1.4}
                color="#d4d4d4"
                position={[4, 3, 4]}
                scale={[5, 3, 1]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={0.9}
                color="#d4d4d4"
                position={[-5, 2, 2]}
                scale={[4, 3, 1]}
                target={[0, 0, 0]}
              />
            </Environment>
            <ContactShadows
              position={[0, -0.68, 0]}
              opacity={0.5}
              scale={6}
              blur={2.2}
              far={2}
              color="#000000"
            />
          </Suspense>
          {interactiveOrbit && (
            <OrbitControls
              enablePan={false}
              enableZoom={false}
              minPolarAngle={Math.PI / 5}
              maxPolarAngle={Math.PI / 2.05}
              dampingFactor={0.07}
              enableDamping
            />
          )}
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
