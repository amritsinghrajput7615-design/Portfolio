import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function Planet3D() {
  const ref = useRef()

  useEffect(() => {
    const el = ref.current
    const W = el.clientWidth
    const H = el.clientHeight

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(W, H)
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 100)
    camera.position.set(0, 0, 5)

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const d1 = new THREE.DirectionalLight(0x9966ff, 3)
    d1.position.set(3, 3, 3)
    scene.add(d1)
    const d2 = new THREE.DirectionalLight(0x00c3ff, 2)
    d2.position.set(-3, -1, 2)
    scene.add(d2)

    const group = new THREE.Group()

    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x88ccaa,
      metalness: 0.6,
      roughness: 0.3,
      emissive: 0x113322,
      emissiveIntensity: 0.2,
    })

    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2
      const r = 1.4 + Math.random() * 0.3
      const geo = new THREE.SphereGeometry(0.18 + Math.random() * 0.12, 6, 6)
      const mat = baseMat.clone()
      mat.color.setHSL(0.35 + Math.random() * 0.15, 0.5, 0.4 + Math.random() * 0.2)
      const m = new THREE.Mesh(geo, mat)
      m.position.set(
        Math.cos(angle) * r,
        (Math.random() - 0.5) * 2.2,
        Math.sin(angle) * r * 0.6
      )
      m.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0)
      group.add(m)
    }

    group.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(1.0, 32, 32),
        new THREE.MeshStandardMaterial({
          color: 0x224433,
          metalness: 0.8,
          roughness: 0.2,
          emissive: 0x112211,
          emissiveIntensity: 0.3,
        })
      )
    )

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.8, 0.03, 8, 100),
      new THREE.MeshBasicMaterial({ color: 0x9966ff, opacity: 0.4, transparent: true })
    )
    ring.rotation.x = 1.1
    group.add(ring)

    scene.add(group)

    let raf
    const animate = () => {
      raf = requestAnimationFrame(animate)
      group.rotation.y += 0.006
      group.rotation.x += 0.001
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(raf)
      renderer.dispose()
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={ref}
      className="absolute inset-0 w-full h-full"
    />
  )
}
