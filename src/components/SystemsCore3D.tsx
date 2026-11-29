import React, { Component, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export type ViewportMode = 'constellation' | 'sensor' | 'quantum' | 'wireframe';

interface SystemsCore3DProps {
  mode: ViewportMode;
  reducedMotion: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center font-mono text-xs uppercase text-primary p-4 text-center">
          3D WebGL context unavailable — fallback telemetry active.
        </div>
      );
    }
    return this.props.children;
  }
}

const MODE_COLORS: Record<
  ViewportMode,
  { outer: string; inner: string; ringA: string; ringB: string; gradA: string; gradB: string }
> = {
  constellation: {
    outer: '#0B0F17',
    inner: '#1D4ED8',
    ringA: '#1D4ED8',
    ringB: '#B45309',
    gradA: '#1D4ED8',
    gradB: '#B45309'
  },
  sensor: {
    outer: '#0B0F17',
    inner: '#B45309',
    ringA: '#1D4ED8',
    ringB: '#B45309',
    gradA: '#2563EB',
    gradB: '#D97706'
  },
  quantum: {
    outer: '#0B0F17',
    inner: '#B45309',
    ringA: '#B45309',
    ringB: '#1D4ED8',
    gradA: '#1E40AF',
    gradB: '#B45309'
  },
  wireframe: {
    outer: '#0B0F17',
    inner: '#1D4ED8',
    ringA: '#0B0F17',
    ringB: '#B45309',
    gradA: '#3B82F6',
    gradB: '#92400E'
  }
};

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uBaseColor;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.35;

    // 4-point drifting mesh gradient wells (Paper Shaders style)
    vec2 p1 = vec2(0.25 + 0.18 * sin(t * 1.1), 0.72 + 0.16 * cos(t * 0.9));
    vec2 p2 = vec2(0.78 + 0.15 * cos(t * 0.8), 0.28 + 0.18 * sin(t * 1.2));
    vec2 p3 = vec2(0.68 + 0.16 * sin(t * 0.7 + 1.5), 0.78 + 0.14 * cos(t * 1.0));

    float d1 = exp(-3.2 * dot(uv - p1, uv - p1));
    float d2 = exp(-3.2 * dot(uv - p2, uv - p2));
    float d3 = exp(-2.8 * dot(uv - p3, uv - p3));

    vec3 col = uBaseColor;
    col = mix(col, uColorA, clamp(d1 * 0.34, 0.0, 0.4));
    col = mix(col, uColorB, clamp(d2 * 0.30, 0.0, 0.36));
    col = mix(col, mix(uColorA, uColorB, 0.5), clamp(d3 * 0.18, 0.0, 0.24));

    // Fine archival paper fiber grain
    float grain = (hash12(gl_FragCoord.xy) - 0.5) * 0.032;
    float fiber = (hash12(floor(gl_FragCoord.xy * vec2(0.5, 1.5))) - 0.5) * 0.016;
    col += grain + fiber;

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

function ShaderGradientBackdrop({
  mode,
  reducedMotion
}: {
  mode: ViewportMode;
  reducedMotion: boolean;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const colors = MODE_COLORS[mode];

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uBaseColor: { value: new THREE.Color('#F7F5F0') },
      uColorA: { value: new THREE.Color(colors.gradA) },
      uColorB: { value: new THREE.Color(colors.gradB) }
    }),
    []
  );

  useEffect(() => {
    if (matRef.current) {
      matRef.current.uniforms.uColorA.value.set(colors.gradA);
      matRef.current.uniforms.uColorB.value.set(colors.gradB);
    }
  }, [colors.gradA, colors.gradB]);

  useFrame((_, delta) => {
    if (!reducedMotion && matRef.current) {
      matRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

function OrbitalRig({ mode, reducedMotion }: SystemsCore3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  const colors = MODE_COLORS[mode];

  const nodePositions = useMemo<[number, number, number][]>(
    () => [
      [1.85, 0.4, 0.2],
      [-1.7, -0.5, 0.6],
      [0.3, 1.75, -0.7],
      [-0.4, -1.65, -0.8],
      [1.1, -1.1, 1.1]
    ],
    []
  );

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const speed = mode === 'quantum' ? 0.65 : mode === 'wireframe' ? 0.45 : 0.28;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * speed;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x += delta * speed * 1.4;
      innerRef.current.rotation.z -= delta * speed * 0.9;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * speed * 0.8;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x -= delta * speed * 0.6;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.15} floatIntensity={0.25}>
        <mesh>
          <icosahedronGeometry args={[1.25, mode === 'quantum' ? 2 : 1]} />
          <meshBasicMaterial color={colors.outer} wireframe />
        </mesh>

        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.62, 0]} />
          <meshStandardMaterial
            color={colors.inner}
            wireframe={mode === 'wireframe'}
            roughness={0.25}
            metalness={0.35}
          />
        </mesh>

        <mesh ref={ringARef} rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[1.85, 0.018, 8, 64]} />
          <meshBasicMaterial color={colors.ringA} />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 4, -0.5, 0.4]}>
          <torusGeometry args={[1.65, 0.015, 8, 64]} />
          <meshBasicMaterial color={colors.ringB} />
        </mesh>

        {nodePositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <boxGeometry args={[0.14, 0.14, 0.14]} />
            <meshStandardMaterial color={idx % 2 === 0 ? colors.ringA : colors.ringB} />
          </mesh>
        ))}
      </Float>
    </group>
  );
}

export function SystemsCore3D({ mode, reducedMotion }: SystemsCore3DProps) {
  return (
    <CanvasErrorBoundary>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.4, 4.6], fov: 42 }}
        gl={{
          powerPreference: 'high-performance',
          antialias: true,
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05
        }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 5, 4]} intensity={1.25} />
        <ShaderGradientBackdrop mode={mode} reducedMotion={reducedMotion} />
        <OrbitalRig mode={mode} reducedMotion={reducedMotion} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={!reducedMotion}
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </CanvasErrorBoundary>
  );
}
