import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const KEYBOARD_ROWS = [
  [
    { label: '1', w: 1 }, { label: '2', w: 1 }, { label: '3', w: 1 }, { label: '4', w: 1 },
    { label: '5', w: 1 }, { label: '6', w: 1 }, { label: '7', w: 1 }, { label: '8', w: 1 },
    { label: '9', w: 1 }, { label: '0', w: 1 }, { label: '-', w: 1 }, { label: '=', w: 1 },
    { label: 'BACK', w: 1.8 },
  ],
  [
    { label: 'TAB', w: 1.4 }, { label: 'Q', w: 1 }, { label: 'W', w: 1 }, { label: 'E', w: 1 },
    { label: 'R', w: 1 }, { label: 'T', w: 1 }, { label: 'Y', w: 1 }, { label: 'U', w: 1 },
    { label: 'I', w: 1 }, { label: 'O', w: 1 }, { label: 'P', w: 1 }, { label: '[', w: 1 },
    { label: ']', w: 1 }, { label: '\\', w: 1.4 },
  ],
  [
    { label: 'CAPS', w: 1.65 }, { label: 'A', w: 1 }, { label: 'S', w: 1 }, { label: 'D', w: 1 },
    { label: 'F', w: 1 }, { label: 'G', w: 1 }, { label: 'H', w: 1 }, { label: 'J', w: 1 },
    { label: 'K', w: 1 }, { label: 'L', w: 1 }, { label: ';', w: 1 }, { label: "'", w: 1 },
    { label: 'ENTER', w: 2.15 },
  ],
  [
    { label: 'SHIFT', w: 2.15 }, { label: 'Z', w: 1 }, { label: 'X', w: 1 }, { label: 'C', w: 1 },
    { label: 'V', w: 1 }, { label: 'B', w: 1 }, { label: 'N', w: 1 }, { label: 'M', w: 1 },
    { label: ',', w: 1 }, { label: '.', w: 1 }, { label: '/', w: 1 }, { label: 'RSHIFT', w: 2.65 },
  ],
  [
    { label: 'CTRL', w: 1.3 }, { label: 'ALT', w: 1.3 }, { label: 'SPACE', w: 6.4 },
    { label: 'FN', w: 1.3 }, { label: 'RCTRL', w: 1.5 },
  ],
]

const TYPING_SEQUENCE = '  Ginartriadi Affandi'

function createKeycapMesh(widthUnits, baseMat, edgeMat) {
  const unit = 0.44
  const gap = 0.06
  const w = widthUnits * unit - gap
  const d = unit - gap
  const h = 0.16

  const geo = new THREE.BoxGeometry(w, h, d)
  const mat = baseMat.clone()
  const mesh = new THREE.Mesh(geo, mat)
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat)
  mesh.add(edges)

  return { mesh, mat }
}

export function Keyboard3D() {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || 680

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100)
    camera.position.set(0, 4.4, 6.2)
    camera.lookAt(0, -0.1, 0)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    const ambient = new THREE.AmbientLight(0xf7f5f0, 1.55)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.3)
    keyLight.position.set(4, 8, 5)
    scene.add(keyLight)

    const accentLight = new THREE.DirectionalLight(0x858178, 0.4)
    accentLight.position.set(-4, 4, -3)
    scene.add(accentLight)

    // Keyboard root positioned cleanly in lower-left Hero background so text stays super legible
    const kbGroup = new THREE.Group()
    kbGroup.rotation.set(0.32, -0.22, 0.04)
    kbGroup.position.set(-0.6, -0.75, 0)
    scene.add(kbGroup)

    // Warm Stone Matte Chassis
    const caseGeo = new THREE.BoxGeometry(6.75, 0.28, 2.55)
    const caseMat = new THREE.MeshStandardMaterial({
      color: 0xeeebe3,
      roughness: 0.7,
      metalness: 0.1,
      transparent: true,
      opacity: 0.7,
    })
    const edgeMat = new THREE.LineBasicMaterial({ color: 0x141413, transparent: true, opacity: 0.2 })
    const kbCase = new THREE.Mesh(caseGeo, caseMat)
    kbCase.position.y = -0.12
    kbCase.add(new THREE.LineSegments(new THREE.EdgesGeometry(caseGeo), edgeMat))
    kbGroup.add(kbCase)

    // Inner recessed plate
    const plateGeo = new THREE.BoxGeometry(6.45, 0.04, 2.28)
    const plateMat = new THREE.MeshStandardMaterial({
      color: 0x141413,
      roughness: 0.7,
      transparent: true,
      opacity: 0.18,
    })
    const plate = new THREE.Mesh(plateGeo, plateMat)
    plate.position.y = 0.02
    kbGroup.add(plate)

    // Build keycaps (Warm Monochrome Minimalism)
    const baseKeyColor = new THREE.Color(0xfcfbf8)
    const activeKeyColor = new THREE.Color(0x141413)
    const modKeyColor = new THREE.Color(0xe5e0d5)
    const accentKeyColor = new THREE.Color(0x2c2b28)

    const baseKeyMat = new THREE.MeshStandardMaterial({
      color: baseKeyColor,
      roughness: 0.55,
      transparent: true,
      opacity: 0.75,
    })

    const keyMap = new Map()
    const allKeys = []
    const unit = 0.44
    const startZ = -0.88

    KEYBOARD_ROWS.forEach((row, rowIdx) => {
      const totalUnits = row.reduce((sum, k) => sum + k.w, 0)
      let cursorX = -(totalUnits * unit) / 2

      row.forEach((keyDef) => {
        const { mesh, mat } = createKeycapMesh(keyDef.w, baseKeyMat, edgeMat)
        const isModifier = keyDef.w > 1 && keyDef.label !== 'SPACE'
        const isSpace = keyDef.label === 'SPACE'
        const isCtrl = keyDef.label === 'CTRL' || keyDef.label === 'RCTRL'
        const restColor = isSpace
          ? activeKeyColor
          : isCtrl
            ? accentKeyColor
            : isModifier
              ? modKeyColor
              : baseKeyColor
        mat.color.copy(restColor)

        const x = cursorX + (keyDef.w * unit) / 2
        const z = startZ + rowIdx * unit
        mesh.position.set(x, 0.12, z)
        kbGroup.add(mesh)

        const entry = {
          mesh,
          mat,
          restY: 0.12,
          restColor,
          flashColor: isSpace ? accentKeyColor : activeKeyColor,
          pressAmount: 0,
        }
        keyMap.set(keyDef.label, entry)
        allKeys.push(entry)
        cursorX += keyDef.w * unit
      })
    })

    // Subtle mouse parallax
    const pointer = { x: 0, y: 0 }
    const onMouseMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 0.45
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 0.22
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true })

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width
        const h = entry.contentRect.height
        if (w > 0 && h > 0) {
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h)
        }
      }
    })
    resizeObserver.observe(container)

    // Self-typing state for "  Ginartriadi Affandi"
    let charIndex = 0
    let lastStepTime = performance.now()
    let animId = null

    function triggerKey(label) {
      const key = keyMap.get(label)
      if (key) {
        key.pressAmount = 1
      }
    }

    function animate(now) {
      const stepInterval = charIndex === TYPING_SEQUENCE.length - 1 ? 950 : 175
      if (now - lastStepTime >= stepInterval) {
        lastStepTime = now
        const ch = TYPING_SEQUENCE[charIndex]

        if (ch === ' ') {
          triggerKey('SPACE')
        } else {
          if (ch >= 'A' && ch <= 'Z') {
            triggerKey('SHIFT')
          }
          triggerKey(ch.toUpperCase())
        }

        charIndex = (charIndex + 1) % TYPING_SEQUENCE.length
      }

      // Smooth spring return + vermilion highlight decay on keycaps
      for (const k of allKeys) {
        if (k.pressAmount > 0.001) {
          k.pressAmount *= 0.86
        } else {
          k.pressAmount = 0
        }
        k.mesh.position.y = k.restY - k.pressAmount * 0.095
        k.mat.color.copy(k.restColor).lerp(k.flashColor, k.pressAmount)
      }

      // Gentle float & mouse parallax
      kbGroup.rotation.y += (-0.26 + pointer.x * 0.35 - kbGroup.rotation.y) * 0.05
      kbGroup.rotation.x += (0.28 + pointer.y * 0.25 - kbGroup.rotation.x) * 0.05
      kbGroup.position.y = -0.75 + Math.sin(now * 0.0012) * 0.04

      renderer.render(scene, camera)
      animId = requestAnimationFrame(animate)
    }
    animId = requestAnimationFrame(animate)

    return () => {
      if (animId) cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      resizeObserver.disconnect()
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose()
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
          else obj.material.dispose()
        }
      })
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    />
  )
}
