import { motion, useReducedMotion } from 'framer-motion'

export function MeshGradient() {
  const reduce = useReducedMotion()

  return (
    <div className="mesh-gradient">
      <motion.div
        className="mesh-gradient__orb mesh-gradient__orb--1"
        animate={reduce ? undefined : {
          x: [0, -30, 20, 0],
          y: [0, 25, -15, 0],
          scale: [1, 1.15, .95, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="mesh-gradient__orb mesh-gradient__orb--2"
        animate={reduce ? undefined : {
          x: [0, 20, -25, 0],
          y: [0, -20, 15, 0],
          scale: [1, .9, 1.1, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="mesh-gradient__orb mesh-gradient__orb--3"
        animate={reduce ? undefined : {
          x: [0, -15, 30, 0],
          y: [0, 30, -10, 0],
          scale: [1, 1.08, .92, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}
