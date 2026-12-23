import { useReducedMotion as fmUseReducedMotion } from 'framer-motion'

export function useReducedMotion() {
  return fmUseReducedMotion() ?? false
}
