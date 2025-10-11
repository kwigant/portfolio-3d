import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import {  useRef, useState } from 'react'

export default function BackgroundAnimator() {
  const { scene } = useThree()
  const [isNight, setIsNight] = useState(false)

  const colors = [
    new THREE.Color('#ffe8cc'), // Morning
    new THREE.Color('#a7cede'), // Daylight
    new THREE.Color('#b389a9'), // Evening
    new THREE.Color('#3f4c76'), // Night
    new THREE.Color('#fedcb3'), // Morning again
  ]

  const lerpedColor = useRef(new THREE.Color())
  const lastPhase = useRef(-1)

  useFrame(({ clock }) => {
    const totalDuration = 120 // total loop duration in seconds
    const t = clock.getElapsedTime() % totalDuration

    const phaseDuration = totalDuration / colors.length
    const phaseIndex = Math.floor(t / phaseDuration)
    const phaseProgress = (t % phaseDuration) / phaseDuration

    if (phaseIndex !== lastPhase.current) {
      lastPhase.current = phaseIndex
      const nowNight = phaseIndex >= 2 // Define "night" phase
      setIsNight(nowNight)
    }

    const colorStart = colors[phaseIndex]
    const colorEnd = colors[(phaseIndex + 1) % colors.length]

    lerpedColor.current.copy(colorStart).lerp(colorEnd, phaseProgress)
    scene.background = lerpedColor.current
  })

  return (
    <pointLight
      intensity={isNight ? 12 : 0}
      castShadow={true}
      color="yellow"
      position={[3, -4, 0]}
    />
  )
}
