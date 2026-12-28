import { Bloom, ChromaticAberration, EffectComposer, Noise } from '@react-three/postprocessing'
import { useTexture } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { BlendFunction } from 'postprocessing'
import { Suspense, useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

function Stars({ count }: { count: number }) {
  const positions = useMemo(() => {
    const data = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      data[i * 3] = (Math.random() - 0.5) * 48
      data[i * 3 + 1] = (Math.random() - 0.5) * 28
      data[i * 3 + 2] = -8 - Math.random() * 24
    }
    return data
  }, [count])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#f4efe8" size={0.028} transparent opacity={0.85} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function Dust({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const data = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      data[i * 3] = (Math.random() - 0.5) * 10
      data[i * 3 + 1] = (Math.random() - 0.5) * 6
      data[i * 3 + 2] = (Math.random() - 0.5) * 6
    }
    return data
  }, [count])

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.02
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#ff8a4a" size={0.018} transparent opacity={0.45} depthWrite={false} />
    </points>
  )
}

function Atmosphere() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        vertexShader: `
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec3 vNormal;
          void main() {
            float fresnel = pow(0.72 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.4);
            vec3 color = mix(vec3(1.0, 0.32, 0.12), vec3(0.35, 0.42, 1.0), fresnel);
            gl_FragColor = vec4(color, fresnel * 0.9);
          }
        `,
      }),
    [],
  )

  return (
    <mesh scale={1.045} material={material}>
      <sphereGeometry args={[1.35, 64, 64]} />
    </mesh>
  )
}

function Mars({ mobile, onReady }: { mobile: boolean; onReady: () => void }) {
  const group = useRef<THREE.Group>(null)
  const [color, normal, bump] = useTexture([
    '/brand/mars-color.webp',
    '/brand/mars-normal.webp',
    '/brand/mars-bump.webp',
  ])
  color.colorSpace = THREE.SRGBColorSpace
  color.anisotropy = mobile ? 2 : 8
  normal.colorSpace = THREE.NoColorSpace
  bump.colorSpace = THREE.NoColorSpace

  useEffect(() => {
    onReady()
  }, [onReady])

  useFrame((state, delta) => {
    const node = group.current
    if (!node) return
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    const progress = window.scrollY / max
    const leave = THREE.MathUtils.smoothstep(progress, 0.04, 0.2)
    const horizon = THREE.MathUtils.smoothstep(progress, 0.62, 0.92)
    node.rotation.y += delta * 0.045
    node.rotation.x = THREE.MathUtils.lerp(node.rotation.x, 0.18 + state.pointer.y * 0.12, 0.04)
    const heroX = mobile ? 0.05 : 1.2
    const sideX = mobile ? 0.72 : 2.85
    const heroY = mobile ? 0.85 : 0.08
    const sideY = mobile ? 1.05 : 0.22
    node.position.x = THREE.MathUtils.lerp(node.position.x, THREE.MathUtils.lerp(heroX, sideX, leave) - horizon * (mobile ? 0.5 : 2.15), 0.08)
    node.position.y = THREE.MathUtils.lerp(node.position.y, THREE.MathUtils.lerp(heroY, sideY, leave) - horizon * (mobile ? 2.2 : 2.85), 0.08)
    const scale = THREE.MathUtils.lerp(mobile ? 0.78 : 1.05, mobile ? 0.48 : 0.62, leave) + horizon * (mobile ? 1.4 : 1.95)
    node.scale.setScalar(THREE.MathUtils.lerp(node.scale.x, scale, 0.08))
  })

  const segments = mobile ? 48 : 96

  return (
    <group ref={group} position={[mobile ? 0.15 : 1.15, mobile ? 0.55 : 0.05, 0]}>
      <mesh>
        <sphereGeometry args={[1.35, segments, segments]} />
        <meshStandardMaterial
          map={color}
          normalMap={normal}
          bumpMap={bump}
          bumpScale={0.045}
          roughness={0.86}
          metalness={0.04}
        />
      </mesh>
      <Atmosphere />
    </group>
  )
}

function Rig({ mobile }: { mobile: boolean }) {
  const { camera } = useThree()
  const born = useRef(performance.now())
  useFrame((state) => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    const progress = window.scrollY / max
    const fly = Math.min(1, (performance.now() - born.current) / 1700)
    const eased = 1 - (1 - fly) ** 3
    const targetZ = (mobile ? 4.6 : 3.55) + progress * 1.35 + (1 - eased) * 3.4
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.06)
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, state.pointer.x * 0.28, 0.04)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, state.pointer.y * 0.16 - progress * 0.28, 0.04)
    camera.lookAt(mobile ? 0.1 : 0.7, 0, 0)
  })
  return null
}

function World({ mobile, effects, onReady }: { mobile: boolean; effects: boolean; onReady: () => void }) {
  return (
    <>
      <color attach="background" args={['#07060a']} />
      <ambientLight intensity={0.08} />
      <directionalLight position={[-4.2, 1.4, 2.2]} intensity={3.4} color="#ffd2b0" />
      <directionalLight position={[3, -1, -2]} intensity={0.35} color="#6d78ff" />
      <Stars count={mobile ? 400 : 1100} />
      <Dust count={mobile ? 80 : 220} />
      <Suspense fallback={null}>
        <Mars mobile={mobile} onReady={onReady} />
      </Suspense>
      <Rig mobile={mobile} />
      {effects && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.55} luminanceThreshold={0.22} luminanceSmoothing={0.3} mipmapBlur />
          <ChromaticAberration offset={new THREE.Vector2(0.0007, 0.00045)} radialModulation={false} modulationOffset={0} />
          <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.18} />
        </EffectComposer>
      )}
    </>
  )
}

export default function MarsScene({
  mobile,
  effects,
  onReady,
}: {
  mobile: boolean
  effects: boolean
  onReady: () => void
}) {
  return (
    <Canvas
      dpr={[1, mobile ? 1.15 : 1.5]}
      camera={{ position: [0, 0, mobile ? 7.2 : 6.8], fov: 38 }}
      gl={{ antialias: !mobile, alpha: false, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
    >
      <World mobile={mobile} effects={effects} onReady={onReady} />
    </Canvas>
  )
}
