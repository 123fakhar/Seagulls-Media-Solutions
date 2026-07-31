"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { SceneAccent, SceneDensity } from "./types";
import {
  createArcMaterial,
  createParticleMaterial,
  createRimMaterial,
} from "./globe-shaders";
import {
  GLOBE_RADIUS,
  MAX_PARALLAX_RAD,
  pickArcRoutes,
  resolveGlobeConfig,
  ROTATION_PERIOD_S,
} from "./globe-utils";
import { GLOBE_LAND_POINTS } from "./globe-land-data";

type GoldenGlobeNetworkProps = {
  accent: SceneAccent;
  density: SceneDensity;
  accentIntensity?: number;
};

type ArcRibbonProps = {
  arc: ReturnType<typeof pickArcRoutes>[number];
  intensity: number;
};

function ArcRibbon({ arc, intensity }: ArcRibbonProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const { geometry, material } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(arc.positions, 3));
    geo.setAttribute("aAlong", new THREE.BufferAttribute(arc.along, 1));
    geo.setAttribute("aSide", new THREE.BufferAttribute(arc.side, 1));

    const indices: number[] = [];
    const vertCount = arc.positions.length / 3;
    const pairs = vertCount / 2;
    for (let i = 0; i < pairs - 1; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const mat = createArcMaterial(intensity, arc.phase);
    return { geometry: geo, material: mat };
  }, [arc, intensity]);

  useFrame(({ clock }) => {
    const mat = material as THREE.ShaderMaterial;
    const t = clock.elapsedTime;
    mat.uniforms.uTime.value = t;
    mat.uniforms.uPulse.value = (t * arc.speed + arc.phase * 0.15) % 1;
  });

  return (
    <mesh ref={meshRef} geometry={geometry} material={material} frustumCulled={false} />
  );
}

export function GoldenGlobeNetwork({
  accent,
  density,
  accentIntensity = 1,
}: GoldenGlobeNetworkProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const targetParallax = useRef({ x: 0, y: 0 });
  const autoRotation = useRef(0);
  const parallaxOffset = useRef({ x: 0, y: 0 });
  const { viewport, gl } = useThree();

  const intensity = Math.min(Math.max(accentIntensity, 0.6), 1.35);

  const config = useMemo(
    () => resolveGlobeConfig(density, viewport.width * viewport.factor),
    [density, viewport.width, viewport.factor],
  );

  const landData = GLOBE_LAND_POINTS[config.particleKey];

  const particleMaterial = useMemo(
    () => createParticleMaterial(intensity),
    [intensity],
  );

  const rimMaterial = useMemo(
    () => createRimMaterial(intensity * 0.85),
    [intensity],
  );

  const particleGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(landData.positions, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(landData.sizes, 1));
    geo.setAttribute("aOpacity", new THREE.BufferAttribute(landData.opacities, 1));
    geo.setAttribute("aHighlight", new THREE.BufferAttribute(landData.highlights, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(landData.phases, 1));
    return geo;
  }, [landData]);

  const arcs = useMemo(
    () => pickArcRoutes(landData.latLon, config.arcCount),
    [landData.latLon, config.arcCount],
  );

  useEffect(() => {
    particleMaterial.uniforms.uGold.value.set(accent.secondary || "#C6A15B");
  }, [accent.secondary, particleMaterial]);

  useEffect(() => {
    const canvas = gl.domElement;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (!inside) {
        targetParallax.current = { x: 0, y: 0 };
        return;
      }

      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      targetParallax.current = {
        x: y * MAX_PARALLAX_RAD,
        y: x * MAX_PARALLAX_RAD,
      };
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [gl]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    autoRotation.current = (t / ROTATION_PERIOD_S) * Math.PI * 2;

    parallaxOffset.current.x = THREE.MathUtils.lerp(
      parallaxOffset.current.x,
      targetParallax.current.x,
      0.035,
    );
    parallaxOffset.current.y = THREE.MathUtils.lerp(
      parallaxOffset.current.y,
      targetParallax.current.y,
      0.035,
    );

    if (groupRef.current) {
      groupRef.current.rotation.x = parallaxOffset.current.x;
      groupRef.current.rotation.y =
        autoRotation.current + parallaxOffset.current.y;
    }

    if (pointsRef.current?.material) {
      const mat = pointsRef.current.material as THREE.ShaderMaterial;
      mat.uniforms.uTime.value = t;
      mat.uniforms.uPixelRatio.value = gl.getPixelRatio();
    }
  });

  return (
    <group ref={groupRef} rotation={[0.12, -0.55, 0]}>
      {/* Soft atmospheric rim — no solid globe surface */}
      <mesh material={rimMaterial} scale={1.06}>
        <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
      </mesh>

      <mesh material={rimMaterial} scale={1.12}>
        <sphereGeometry args={[GLOBE_RADIUS, 48, 48]} />
      </mesh>

      <points
        ref={pointsRef}
        geometry={particleGeometry}
        material={particleMaterial}
        frustumCulled={false}
      />

      {arcs.map((arc, i) => (
        <ArcRibbon key={i} arc={arc} intensity={intensity} />
      ))}
    </group>
  );
}
