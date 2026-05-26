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
