import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import PipeScene from './PipeScene'
import styles from './HeroCanvas.module.css'

function Fallback() {
  return null
}

export default function HeroCanvas() {
  return (
    <div className={styles.wrapper}>
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 58 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <Suspense fallback={<Fallback />}>
          <PipeScene />
        </Suspense>
      </Canvas>
    </div>
  )
}
