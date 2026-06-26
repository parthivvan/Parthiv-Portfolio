import { motion } from 'framer-motion'

interface AnimatedTextProps {
  text: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  highlight?: string
  delay?: number
  id?: string
}

export function AnimatedText({ text, className = '', as: Tag = 'h1', highlight, delay = 0, id }: AnimatedTextProps) {
  const words = text.split(' ')

  return (
    <Tag className={className} id={id}>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} style={{ display: 'inline-block', marginRight: '.28em', overflow: 'hidden' }}>
          <motion.span
            style={{ display: 'inline-block' }}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: .6,
              delay: delay + wordIndex * 0.08,
              ease: [.22, 1, .36, 1],
            }}
          >
            {highlight && word.toLowerCase().includes(highlight.toLowerCase()) ? (
              <em>{word}</em>
            ) : (
              word
            )}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
