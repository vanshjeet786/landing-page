# 3D Models in the Codebase

## 1. Spine Model (`components/three/gsap/SpineModel.tsx`)
This model represents the back and spine, complete with procedural vertebrae and an 'injured' point that heals based on scroll progress.

```tsx
"use client"
import React, { useRef, useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MeshTransmissionMaterial } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function SpineModel({ isVisible = true }: { isVisible?: boolean }) {
  const groupRef = useRef<THREE.Group>(null!)
  const materialRefs = useRef<THREE.MeshPhysicalMaterial[]>([])

  // Create 12 procedural vertebrae
  const numVertebrae = 12

  // Initial positions
  const initialPositions = useMemo(() => {
    return Array.from({ length: numVertebrae }).map((_, i) => {
      // Curve of the spine
      const y = (i - numVertebrae / 2) * 0.4
      const x = Math.sin(i * 0.4) * 0.2
      const z = Math.cos(i * 0.4) * 0.2
      return new THREE.Vector3(x, y, z)
    })
  }, [])

  // "Injured" vertebra index (e.g. lower back, index 8)
  const injuredIndex = 8

  useEffect(() => {
    if (!isVisible) return

    const ctx = gsap.context(() => {
      // Create a dummy object to track scroll progress
      const progressTracker = { val: 0 };

      // We use ScrollTrigger to animate the dummy object
      gsap.to(progressTracker, {
        val: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "main",
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
        onUpdate: () => {
          if (!groupRef.current) return;
          const p = progressTracker.val;

          // Rotate spine based on scroll progress
          groupRef.current.rotation.y = p * Math.PI * 4;
          groupRef.current.rotation.z = p * Math.PI * 0.5;
          groupRef.current.position.y = p * 2; // move up slightly to center the injured point

          groupRef.current.children.forEach((mesh, i) => {
            const factor = 1 + (p * 2); // expand 3x at bottom

            mesh.position.x = initialPositions[i].x * factor * (1 + (p*2));
            mesh.position.y = initialPositions[i].y * factor;
            mesh.position.z = initialPositions[i].z * factor * (1 + (p*2));

            // Healing color effect for injured point
            if (i === injuredIndex && materialRefs.current[i]) {
               // #ff3333 -> #ddfe71
               const r = THREE.MathUtils.lerp(1, 0.86, Math.min(p * 2, 1));
               const g = THREE.MathUtils.lerp(0.2, 0.99, Math.min(p * 2, 1));
               const b = THREE.MathUtils.lerp(0.2, 0.44, Math.min(p * 2, 1));
               materialRefs.current[i].color.setRGB(r, g, b);
            }
          })
        }
      })
    })

    return () => ctx.revert()
  }, [isVisible, initialPositions])

  // Continuous subtle idle animation
  useFrame((state, delta) => {
      if (groupRef.current) {
         groupRef.current.position.y += Math.sin(state.clock.elapsedTime) * 0.002;
      }
  });

  if (!isVisible) return null

  return (
    <group ref={groupRef} scale={[1.5, 1.5, 1.5]} position={[1.5, 0, 0]}>
      {initialPositions.map((pos, i) => (
        <mesh key={i} position={[pos.x, pos.y, pos.z]}>
          <cylinderGeometry args={[0.25, 0.28, 0.3, 16]} />

          <MeshTransmissionMaterial
            ref={(el) => {
               if(el) materialRefs.current[i] = el as any;
            }}
            color={i === injuredIndex ? "#ff3333" : "#addcec"}
            backside={true}
            samples={4}
            thickness={0.8}
            chromaticAberration={0.1}
            anisotropy={0.3}
            distortion={0.2}
            distortionScale={0.3}
            temporalDistortion={0.1}
            transparent={true}
            opacity={0.9}
            roughness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
      ))}
    </group>
  )
}
```

## 2. Sports Injury / Joint Model (`components/three/gsap/JointModel.tsx`)
Used for the sports injury section, this models a joint capsule between two bones with dynamic healing animations.

```tsx
"use client"
import React, { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function JointModel({ isVisible = true }: { isVisible?: boolean }) {
  const groupRef = useRef<THREE.Group>(null!)
  const jointMaterialRef = useRef<THREE.MeshPhysicalMaterial>(null!)

  useEffect(() => {
    if (!isVisible) return

    const ctx = gsap.context(() => {
      const progressTracker = { val: 0 };

      gsap.to(progressTracker, {
        val: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "main",
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
        onUpdate: () => {
          if (!groupRef.current) return;
          const p = progressTracker.val;

          groupRef.current.rotation.y = p * Math.PI * 4;
          groupRef.current.rotation.z = p * Math.PI * 0.25;

          const topBone = groupRef.current.children[0];
          const bottomBone = groupRef.current.children[1];
          const jointCapsule = groupRef.current.children[2];

          topBone.position.y = 0.8 + (p * 1.5);
          bottomBone.position.y = -0.8 - (p * 1.5);

          const s = 1 + (p * 1.5);
          jointCapsule.scale.set(s, s, s);

          if (jointMaterialRef.current) {
               // #ff3333 -> #ddfe71
               const r = THREE.MathUtils.lerp(1, 0.86, Math.min(p * 2, 1));
               const g = THREE.MathUtils.lerp(0.2, 0.99, Math.min(p * 2, 1));
               const b = THREE.MathUtils.lerp(0.2, 0.44, Math.min(p * 2, 1));
               jointMaterialRef.current.color.setRGB(r, g, b);
          }
        }
      })
    })

    return () => ctx.revert()
  }, [isVisible])

  useFrame((state) => {
      if (groupRef.current) {
         groupRef.current.position.y += Math.sin(state.clock.elapsedTime) * 0.002;
      }
  });

  if (!isVisible) return null

  return (
    <group ref={groupRef} scale={[1.2, 1.2, 1.2]} position={[1.5, 0, 0]}>
      {/* Top Bone */}
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.2, 0.15, 1.2, 16]} />
        <MeshTransmissionMaterial
            color="#addcec"
            thickness={0.8}
            chromaticAberration={0.1}
            roughness={0.05}
            clearcoat={1}
            backside
        />
      </mesh>

      {/* Bottom Bone */}
      <mesh position={[0, -0.8, 0]}>
        <cylinderGeometry args={[0.15, 0.2, 1.2, 16]} />
        <MeshTransmissionMaterial
            color="#addcec"
            thickness={0.8}
            chromaticAberration={0.1}
            roughness={0.05}
            clearcoat={1}
            backside
        />
      </mesh>

      {/* Joint Capsule (Injury Point) */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <MeshTransmissionMaterial
            ref={jointMaterialRef as any}
            color="#ff3333"
            thickness={1.5}
            chromaticAberration={0.2}
            roughness={0.1}
            distortion={0.5}
            distortionScale={0.5}
            temporalDistortion={0.2}
            clearcoat={1}
            backside
        />
      </mesh>
    </group>
  )
}
```

## 3. Women's Pelvis (`components/three/Anatomy.tsx`)
The pelvis model is dynamically generated through the `Anatomy` component using `part='pelvis'`, which adjusts its scale and position.

```tsx
// Extracted from components/three/Anatomy.tsx
  // Smooth position transition based on part
  const targetX = part === 'pelvis' ? 1.5 : (offset > 0.5 ? -2.5 : 0)
  mesh.current.position.x = THREE.MathUtils.lerp(mesh.current.position.x, targetX, 0.1)

  // Geometry adjustments for focus areas
  const scale: [number, number, number] = part === 'pelvis' ? [2, 2, 2] : [1, 1, 1]
```

## 4. Knee Model (`components/three/Scene.tsx` & `Anatomy.tsx`)
The knee pain section leverages the general Anatomy components, specifically passing `part='knee'` into the layout logic, handled by `Anatomy.tsx`'s dynamic model generation depending on the active concept.

```tsx
// In app/knee-pain/page.tsx
export default async function KneePain({ searchParams }: { searchParams: Promise<{ concept?: string }> }) {
  const concept = parseInt((await searchParams)?.concept || '1')
  return <ConceptLayout content={content.knee} concept={concept} pageType="injury" />
}
```
