import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function WatchCase({ color = '#C0C0C0', accentColor = '#088395' }) {
  const group = useRef()

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.05
    }
  })

  return (
    <group ref={group}>
      {/* Main watch body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 0.35, 64]} />
        <meshStandardMaterial color={color} metalness={0.95} roughness={0.1} envMapIntensity={1.5} />
      </mesh>

      {/* Bezel ring top */}
      <mesh position={[0, 0.18, 0]}>
        <torusGeometry args={[1.22, 0.06, 16, 64]} />
        <meshStandardMaterial color="#B8860B" metalness={0.95} roughness={0.1} envMapIntensity={1.5} />
      </mesh>

      {/* Bezel ring bottom */}
      <mesh position={[0, -0.18, 0]} rotation={[Math.PI, 0, 0]}>
        <torusGeometry args={[1.22, 0.06, 16, 64]} />
        <meshStandardMaterial color="#B8860B" metalness={0.95} roughness={0.1} envMapIntensity={1.5} />
      </mesh>

      {/* Watch dial */}
      <mesh position={[0, 0.176, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.1, 64]} />
        <meshStandardMaterial color={accentColor} metalness={0.3} roughness={0.4} envMapIntensity={0.8} />
      </mesh>

      {/* Sub-dial ring */}
      <mesh position={[0, 0.178, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.85, 0.88, 64]} />
        <meshStandardMaterial color="#FFFFFF" metalness={0.9} roughness={0.1} transparent opacity={0.15} />
      </mesh>

      {/* Hour hand */}
      <mesh position={[0, 0.185, -0.15]} rotation={[-Math.PI / 2, 0, -0.8]}>
        <boxGeometry args={[0.06, 0.5, 0.015]} />
        <meshStandardMaterial color="#FFFFFF" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Minute hand */}
      <mesh position={[0, 0.185, -0.35]} rotation={[-Math.PI / 2, 0, 0.3]}>
        <boxGeometry args={[0.04, 0.72, 0.015]} />
        <meshStandardMaterial color="#FFFFFF" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Second hand */}
      <mesh position={[0, 0.19, -0.6]} rotation={[-Math.PI / 2, 0, 1.2]}>
        <boxGeometry args={[0.02, 0.85, 0.01]} />
        <meshStandardMaterial color="#FF6B35" metalness={0.7} roughness={0.3} emissive="#FF6B35" emissiveIntensity={0.3} />
      </mesh>

      {/* Center dot */}
      <mesh position={[0, 0.188, 0]}>
        <sphereGeometry args={[0.06, 32, 32]} />
        <meshStandardMaterial color="#B8860B" metalness={0.95} roughness={0.1} />
      </mesh>

      {/* Hour markers */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2 - Math.PI / 2
        const x = Math.cos(angle) * 0.92
        const z = Math.sin(angle) * 0.92
        const isMain = i % 3 === 0
        return (
          <mesh key={i} position={[x, 0.183, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <boxGeometry args={[isMain ? 0.08 : 0.04, isMain ? 0.15 : 0.08, 0.01]} />
            <meshStandardMaterial color="#FFFFFF" metalness={0.9} roughness={0.1} />
          </mesh>
        )
      })}

      {/* Crown */}
      <mesh position={[1.35, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.2, 32]} />
        <meshStandardMaterial color="#B8860B" metalness={0.95} roughness={0.1} />
      </mesh>

      {/* Crown guard */}
      <mesh position={[1.28, 0, 0]}>
        <boxGeometry args={[0.08, 0.25, 0.15]} />
        <meshStandardMaterial color={color} metalness={0.95} roughness={0.1} />
      </mesh>

      {/* Band lugs */}
      <mesh position={[0.5, 0, 1.4]} rotation={[0.3, 0, 0]}>
        <boxGeometry args={[0.3, 0.3, 0.5]} />
        <meshStandardMaterial color={color} metalness={0.95} roughness={0.1} />
      </mesh>
      <mesh position={[-0.5, 0, 1.4]} rotation={[-0.3, 0, 0]}>
        <boxGeometry args={[0.3, 0.3, 0.5]} />
        <meshStandardMaterial color={color} metalness={0.95} roughness={0.1} />
      </mesh>
      <mesh position={[0.5, 0, -1.4]} rotation={[-0.3, 0, 0]}>
        <boxGeometry args={[0.3, 0.3, 0.5]} />
        <meshStandardMaterial color={color} metalness={0.95} roughness={0.1} />
      </mesh>
      <mesh position={[-0.5, 0, -1.4]} rotation={[0.3, 0, 0]}>
        <boxGeometry args={[0.3, 0.3, 0.5]} />
        <meshStandardMaterial color={color} metalness={0.95} roughness={0.1} />
      </mesh>
    </group>
  )
}

function WatchBand({ color = '#1a1a2e' }) {
  return (
    <group>
      {/* Top band */}
      <mesh position={[0, 0, 2.2]} rotation={[0.15, 0, 0]}>
        <boxGeometry args={[1.0, 0.15, 1.6]} />
        <meshStandardMaterial color={color} metalness={0.2} roughness={0.7} />
      </mesh>
      {/* Bottom band */}
      <mesh position={[0, 0, -2.2]} rotation={[-0.15, 0, 0]}>
        <boxGeometry args={[1.0, 0.15, 1.6]} />
        <meshStandardMaterial color={color} metalness={0.2} roughness={0.7} />
      </mesh>
      {/* Band links detail - top */}
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={`top-${i}`} position={[0, 0.09, 1.5 + i * 0.25]} rotation={[0.15, 0, 0]}>
          <boxGeometry args={[0.95, 0.02, 0.02]} />
          <meshStandardMaterial color="#333333" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
      {/* Band links detail - bottom */}
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={`bot-${i}`} position={[0, 0.09, -1.5 - i * 0.25]} rotation={[-0.15, 0, 0]}>
          <boxGeometry args={[0.95, 0.02, 0.02]} />
          <meshStandardMaterial color="#333333" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
    </group>
  )
}

export default function WatchModel({ 
  caseColor = '#C0C0C0', 
  dialColor = '#088395', 
  bandColor = '#1a1a2e',
  scale = 1,
  autoRotate = true,
  floatSpeed = 1,
  mouseX = 0,
  mouseY = 0,
}) {
  const groupRef = useRef()
  const lightRef = useRef()

  useFrame((state) => {
    if (groupRef.current) {
      if (autoRotate) {
        groupRef.current.rotation.y += 0.003
      }
      const targetRotX = mouseY * 0.3
      const targetRotZ = -mouseX * 0.15
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.05
      groupRef.current.rotation.z += (targetRotZ - groupRef.current.rotation.z) * 0.05
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5 * floatSpeed) * 0.15
    }

    if (lightRef.current) {
      lightRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.8) * 4
      lightRef.current.position.z = Math.cos(state.clock.elapsedTime * 0.8) * 4
      lightRef.current.intensity = 1.5 + Math.sin(state.clock.elapsedTime * 1.2) * 0.5
    }
  })

  return (
    <group ref={groupRef} scale={scale}>
      <WatchCase color={caseColor} accentColor={dialColor} />
      <WatchBand color={bandColor} />

      <pointLight
        ref={lightRef}
        position={[3, 3, 3]}
        intensity={2}
        color="#ffffff"
        distance={10}
      />
      <pointLight
        position={[-3, 2, -2]}
        intensity={1}
        color="#05BFDB"
        distance={8}
      />
      <pointLight
        position={[0, -3, 2]}
        intensity={0.5}
        color="#D4A574"
        distance={6}
      />

      {/* Ground reflection */}
      <mesh position={[0, -1.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial
          color="#000000"
          metalness={0.9}
          roughness={0.1}
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  )
}
