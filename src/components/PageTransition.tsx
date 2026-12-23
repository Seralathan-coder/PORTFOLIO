import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { pageVariants } from '../animations/pageVariants'

export function PageTransition({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  )
}
