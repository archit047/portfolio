import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function OrbitalScene() {
  const hostRef = useRef(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return undefined

    let renderer
    let frame = 0
    let observer
    const pointer = { x: 0, y: 0 }
    const rotationTarget = { x: 0, y: 0 }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let isDragging = false
    let hasDragged = false
    let activePointerId = null
    let previousPoint = { x: 0, y: 0 }
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
    camera.position.set(0, 0, 8.5)

    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
    } catch {
      host.classList.add('scene-fallback')
      return undefined
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.18
    renderer.domElement.setAttribute('aria-hidden', 'true')
    host.appendChild(renderer.domElement)

    const ambient = new THREE.AmbientLight(0xc8f7e0, 1.75)
    const keyLight = new THREE.PointLight(0xd4ff6d, 60, 18, 2)
    keyLight.position.set(3, 2.8, 4)
    const rimLight = new THREE.PointLight(0x9574ff, 42, 16, 2)
    rimLight.position.set(-3, -1, -2)
    scene.add(ambient, keyLight, rimLight)

    const objectGroup = new THREE.Group()
    scene.add(objectGroup)

    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xc9f77a,
      metalness: 0.58,
      roughness: 0.22,
      clearcoat: 0.9,
      clearcoatRoughness: 0.18,
      flatShading: true,
    })
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.17, 2), coreMaterial)
    objectGroup.add(core)

    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.205, 1),
      new THREE.MeshBasicMaterial({ color: 0xf5ffc5, wireframe: true, transparent: true, opacity: 0.22 }),
    )
    objectGroup.add(wire)

    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x98e889, transparent: true, opacity: 0.66 })
    const orbitOne = new THREE.Mesh(new THREE.TorusGeometry(1.74, 0.009, 8, 180), ringMaterial)
    orbitOne.rotation.set(0.88, 0.26, 0.12)
    objectGroup.add(orbitOne)

    const orbitTwo = new THREE.Mesh(
      new THREE.TorusGeometry(2.02, 0.006, 8, 180),
      new THREE.MeshBasicMaterial({ color: 0xb99cff, transparent: true, opacity: 0.5 }),
    )
    orbitTwo.rotation.set(1.4, -0.45, 0.8)
    objectGroup.add(orbitTwo)

    const nodeGeometry = new THREE.SphereGeometry(0.047, 16, 16)
    const nodeMaterial = new THREE.MeshStandardMaterial({ color: 0xf6ffbd, emissive: 0x8faf49, emissiveIntensity: 0.7, roughness: 0.24 })
    const nodePoints = [
      [1.2, 0.25, 1.08], [-0.95, 0.82, 0.92], [0.25, -1.02, 0.9],
      [-1.2, -0.2, -0.3], [0.82, 1.07, -0.58], [-0.18, -0.55, -1.15],
      [1.42, -0.35, 0.15], [-0.64, 1.35, -0.12],
    ]
    nodePoints.forEach((point) => {
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial)
      node.position.set(...point)
      objectGroup.add(node)
    })

    const dustPositions = new Float32Array(270 * 3)
    for (let i = 0; i < 270; i += 1) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 9
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 7
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1
    }
    const dustGeometry = new THREE.BufferGeometry()
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3))
    const dust = new THREE.Points(
      dustGeometry,
      new THREE.PointsMaterial({ color: 0xc1d7c3, size: 0.022, transparent: true, opacity: 0.62, sizeAttenuation: true }),
    )
    scene.add(dust)

    const resize = () => {
      const width = Math.max(host.clientWidth, 1)
      const height = Math.max(host.clientHeight, 1)
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.position.z = width < 460 ? 9.4 : 8.5
      camera.updateProjectionMatrix()
    }
    observer = new ResizeObserver(resize)
    observer.observe(host)
    resize()

    const onPointerDown = (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return
      isDragging = true
      hasDragged = true
      activePointerId = event.pointerId
      previousPoint = { x: event.clientX, y: event.clientY }
      rotationTarget.x = objectGroup.rotation.x
      rotationTarget.y = objectGroup.rotation.y
      host.classList.add('is-dragging')
      host.setPointerCapture?.(event.pointerId)
    }

    const onPointerMove = (event) => {
      const bounds = host.getBoundingClientRect()
      pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.7
      pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.7

      if (!isDragging || event.pointerId !== activePointerId) return

      const deltaX = event.clientX - previousPoint.x
      const deltaY = event.clientY - previousPoint.y
      rotationTarget.y += deltaX * 0.009
      rotationTarget.x += (event.pointerType === 'touch' ? deltaX * 0.0015 : deltaY * 0.009)
      rotationTarget.x = THREE.MathUtils.clamp(rotationTarget.x, -1.25, 1.25)
      previousPoint = { x: event.clientX, y: event.clientY }
    }

    const endDrag = (event) => {
      if (activePointerId !== event.pointerId) return
      isDragging = false
      activePointerId = null
      host.classList.remove('is-dragging')
      if (host.hasPointerCapture?.(event.pointerId)) host.releasePointerCapture(event.pointerId)
    }

    const onPointerLeave = () => {
      if (!isDragging && !hasDragged) { pointer.x = 0; pointer.y = 0 }
    }

    host.addEventListener('pointerdown', onPointerDown)
    host.addEventListener('pointermove', onPointerMove, { passive: true })
    host.addEventListener('pointerup', endDrag)
    host.addEventListener('pointercancel', endDrag)
    host.addEventListener('pointerleave', onPointerLeave, { passive: true })

    const clock = new THREE.Clock()
    const draw = () => {
      const elapsed = clock.getElapsedTime()
      if (!hasDragged) {
        rotationTarget.y = pointer.x * 0.55 + (reducedMotion ? 0 : Math.sin(elapsed * 0.22) * 0.12)
        rotationTarget.x = pointer.y * 0.4 + (reducedMotion ? 0 : Math.sin(elapsed * 0.17) * 0.07)
      }
      objectGroup.rotation.y += (rotationTarget.y - objectGroup.rotation.y) * (isDragging ? 0.2 : 0.08)
      objectGroup.rotation.x += (rotationTarget.x - objectGroup.rotation.x) * (isDragging ? 0.2 : 0.08)
      if (!reducedMotion) {
        orbitOne.rotation.z += 0.0018
        orbitTwo.rotation.y -= 0.0012
        dust.rotation.y = elapsed * 0.012
      }
      renderer.render(scene, camera)
      frame = window.requestAnimationFrame(draw)
    }
    draw()

    return () => {
      window.cancelAnimationFrame(frame)
      observer?.disconnect()
      host.removeEventListener('pointerdown', onPointerDown)
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerup', endDrag)
      host.removeEventListener('pointercancel', endDrag)
      host.removeEventListener('pointerleave', onPointerLeave)
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose()
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material]
          materials.forEach((material) => material.dispose())
        }
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div className="orbital-scene" ref={hostRef} />
}

export default OrbitalScene
