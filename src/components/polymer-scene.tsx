"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { useEffect, useMemo, useRef, useState } from "react"
import { Color, InstancedMesh, Object3D, Vector3 } from "three"

function Particles() {
  const flakes = useRef<InstancedMesh>(null)
  const pellets = useRef<InstancedMesh>(null)
  const pointer = useRef(new Vector3())
  const dummy = useMemo(() => new Object3D(), [])
  const data = useMemo(() => {
    let seed = 2029
    const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296 }
    return Array.from({ length: 70 }, (_, i) => {
      const t = i / 70
      return { x: -1.7 + t * 3.5 + (random() - .5) * 1.45, y: -1.45 + t * 3.2 + (random() - .5) * 1.1, z: (random() - .5) * 2, angle: random() * 6, size: .018 + random() * .063, color: new Color(t < .5 ? (i % 3 ? "#369a85" : "#1b6891") : (i % 3 ? "#8eb62f" : "#c6e840")) }
    })
  }, [])
  useEffect(() => {
    const move = (e: PointerEvent) => pointer.current.set((e.clientX / innerWidth - .5) * .6, (e.clientY / innerHeight - .5) * .4, 0)
    window.addEventListener("pointermove", move, { passive: true })
    data.forEach((p, i) => (i < 35 ? flakes : pellets).current?.setColorAt(i % 35, p.color))
    return () => window.removeEventListener("pointermove", move)
  }, [data])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    data.forEach((p, i) => {
      const phase = Math.sin(t * .6 + p.angle)
      dummy.position.set(p.x + phase * .09 + pointer.current.x * (1 + p.z), p.y + Math.cos(t * .52 + p.angle) * .08 - pointer.current.y * (1 + p.z), p.z)
      dummy.rotation.set(p.angle + t * .21, p.angle * .75 + t * .15, p.angle)
      dummy.scale.set(p.size * (i < 35 ? 1.65 : 1), p.size * (i < 35 ? .35 : 1.15), p.size)
      dummy.updateMatrix()
      ;(i < 35 ? flakes : pellets).current?.setMatrixAt(i % 35, dummy.matrix)
    })
    if (flakes.current) flakes.current.instanceMatrix.needsUpdate = true
    if (pellets.current) pellets.current.instanceMatrix.needsUpdate = true
  })
  return <><ambientLight intensity={1.4} /><directionalLight color="#d9ff93" intensity={3} position={[2, 4, 4]} />
    <instancedMesh ref={flakes} args={[undefined, undefined, 35]} frustumCulled={false}><dodecahedronGeometry args={[1, 0]} /><meshStandardMaterial roughness={.36} metalness={.15} transparent opacity={.76} /></instancedMesh>
    <instancedMesh ref={pellets} args={[undefined, undefined, 35]} frustumCulled={false}><capsuleGeometry args={[.68, .58, 3, 7]} /><meshStandardMaterial roughness={.38} transparent opacity={.83} /></instancedMesh>
  </>
}

export default function Scene({ running }: { running: boolean }) {
  const [lost, setLost] = useState(false)
  return lost ? null : <Canvas dpr={[1, 1.25]} frameloop={running ? "always" : "never"} camera={{ position: [0, 0, 5.8], fov: 44 }} gl={{ alpha: true, antialias: false, powerPreference: "low-power" }} onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", () => setLost(true), { once: true })}><Particles /></Canvas>
}
