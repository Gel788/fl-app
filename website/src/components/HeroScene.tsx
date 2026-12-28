import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const vertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPos;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragment = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPos;
  uniform float uTime;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1.0, 0.0, 0.0)), f.x), mix(hash(i + vec3(0.0, 1.0, 0.0)), hash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
      mix(mix(hash(i + vec3(0.0, 0.0, 1.0)), hash(i + vec3(1.0, 0.0, 1.0)), f.x), mix(hash(i + vec3(0.0, 1.0, 1.0)), hash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
      f.z
    );
  }

  void main() {
    float n = noise(vPos * 2.4 + uTime * 0.015);
    float n2 = noise(vPos * 6.0);
    vec3 lightDir = normalize(vec3(0.55, 0.35, 0.85));
    float light = dot(normalize(vNormal), lightDir);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0)), 0.0), 2.4);
    vec3 shadow = vec3(0.015, 0.015, 0.018);
    vec3 mid = vec3(0.16, 0.15, 0.14);
    vec3 lit = vec3(0.92, 0.88, 0.82);
    float shade = smoothstep(-0.05, 0.78, light);
    float spec = pow(max(light, 0.0), 18.0);
    vec3 color = mix(shadow, mix(mid, lit, shade), 0.42 + n * 0.38 + n2 * 0.16);
    color += spec * vec3(1.0, 0.98, 0.94) * 0.55;
    color += fresnel * vec3(0.9, 0.84, 0.76) * 0.55;
    gl_FragColor = vec4(color, 1.0);
  }
`

function Planet({ mobile }: { mobile: boolean }) {
  const group = useRef<THREE.Group>(null)
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: vertex,
        fragmentShader: fragment,
      }),
    [],
  )

  useFrame((state, delta) => {
    const node = group.current
    if (!node) return
    material.uniforms.uTime.value += delta
    node.rotation.y += delta * 0.12
    node.rotation.x = THREE.MathUtils.lerp(node.rotation.x, state.pointer.y * 0.28, 0.04)
    node.rotation.z = THREE.MathUtils.lerp(node.rotation.z, state.pointer.x * -0.18, 0.04)
  })

  const segments = mobile ? 36 : 72

  return (
    <group ref={group}>
      <mesh material={material}>
        <sphereGeometry args={[1.28, segments, segments]} />
      </mesh>
      <mesh scale={1.045}>
        <sphereGeometry args={[1.28, 32, 32]} />
        <meshBasicMaterial color="#d8cfc4" transparent opacity={0.06} side={THREE.BackSide} />
      </mesh>
      <mesh rotation={[1.22, 0.15, 0.4]}>
        <torusGeometry args={[1.68, 0.006, 8, 128]} />
        <meshBasicMaterial color="#f7f3ee" transparent opacity={0.42} />
      </mesh>
    </group>
  )
}

export default function HeroScene({ mobile }: { mobile: boolean }) {
  return (
    <Canvas
      dpr={[1, mobile ? 1.2 : 1.5]}
      camera={{ position: [0, 0, 4.2], fov: 38 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
    >
      <Planet mobile={mobile} />
    </Canvas>
  )
}
