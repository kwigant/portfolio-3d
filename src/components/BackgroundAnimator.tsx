import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useRef } from 'react'

export default function BackgroundAnimator() {
  const { scene } = useThree()

  // Define your four colors
  const colors = [
   
    new THREE.Color('#ffe8cc'), // Warm morning
    new THREE.Color('#a7cede'), // Daylight
    new THREE.Color('#b389a9'), // Evening
    new THREE.Color('#3f4c76'), // Night
     new THREE.Color('#fedcb3'),
  ]

  const lerpedColor = useRef(new THREE.Color())

  useFrame(({ clock }) => {
    const totalDuration = 240 // 240 seconds = 4 minutes full loop
    const t = clock.getElapsedTime() % totalDuration

    const phaseDuration = totalDuration / colors.length // 60 seconds per phase
    const phaseIndex = Math.floor(t / phaseDuration)
    const phaseProgress = (t % phaseDuration) / phaseDuration // 0 to 1

    const colorStart = colors[phaseIndex]
    const colorEnd = colors[(phaseIndex + 1) % colors.length]

    lerpedColor.current.copy(colorStart).lerp(colorEnd, phaseProgress)
    scene.background = lerpedColor.current
  })

  return null
}
