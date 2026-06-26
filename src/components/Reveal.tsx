import { motion, useReducedMotion, type TargetAndTransition } from 'framer-motion'
import type { ReactNode } from 'react'

type Variant = 'fade-up' | 'fade-left' | 'fade-right' | 'scale' | 'blur'

const variants: Record<Variant, { initial: TargetAndTransition; animate: TargetAndTransition }> = {
  'fade-up': { initial: { opacity: 0, y: 32 }, animate: { opacity: 1, y: 0 } },
  'fade-left': { initial: { opacity: 0, x: -40 }, animate: { opacity: 1, x: 0 } },
  'fade-right': { initial: { opacity: 0, x: 40 }, animate: { opacity: 1, x: 0 } },
  'scale': { initial: { opacity: 0, scale: .92 }, animate: { opacity: 1, scale: 1 } },
  'blur': { initial: { opacity: 0, filter: 'blur(10px)' }, animate: { opacity: 1, filter: 'blur(0px)' } },
}

interface RevealProps {
  children: ReactNode
  className?: string
  variant?: Variant
  delay?: number
}

export function Reveal({ children, className = '', variant = 'fade-up', delay = 0 }: RevealProps) {
  const reduce = useReducedMotion()
  const v = variants[variant]

  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 1 } : v.initial}
      whileInView={reduce ? { opacity: 1 } : v.animate}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: .7, delay, ease: [.22, 1, .36, 1] }}
    >
      {children}
    </motion.div>
  )
}
