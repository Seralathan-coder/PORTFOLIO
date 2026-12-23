import type { Variants } from 'framer-motion'

export const foldVariants: Variants = {
  rest: {
    rotateX: 0,
    rotateY: 0,
    z: 0,
  },
  hover: {
    z: 30,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
}

// For the folding "panel" inner segments
export const panelFoldVariants = {
  closed: (custom: { rotateX: number; delay: number }) => ({
    rotateX: custom.rotateX,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: custom.delay },
  }),
  open: (custom: { delay: number }) => ({
    rotateX: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: custom.delay },
  }),
}

export const cardEnterVariants: Variants = {
  hidden: { opacity: 0, scale: 0.7, y: 40, filter: 'blur(10px)' },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.9,
      delay: 0.4 + i * 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}
