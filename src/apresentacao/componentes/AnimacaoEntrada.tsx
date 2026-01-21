import { motion } from "framer-motion"

type Props = {
  children: React.ReactNode
  atraso?: number
}

export function AnimacaoEntrada({ children, atraso = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: atraso }}
    >
      {children}
    </motion.div>
  )
}
