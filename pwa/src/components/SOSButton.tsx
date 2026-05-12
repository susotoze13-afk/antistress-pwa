import { motion } from 'framer-motion'

interface Props {
  onClick: () => void
}

export default function SOSButton({ onClick }: Props) {
  return (
    <motion.button
      onClick={onClick}
      className="relative w-[200px] h-[200px] rounded-full cursor-pointer
                 flex items-center justify-center text-white font-bold text-xl
                 bg-gradient-to-br from-primary to-primary-dark
                 shadow-[0_0_40px_rgba(124,106,196,0.5)]
                 focus:outline-none focus:ring-4 focus:ring-primary/50"
      aria-label="Экстренная помощь SOS"
      animate={{ scale: [1, 1.04, 1] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="text-5xl">💜</span>
      <span className="absolute bottom-10 text-sm font-semibold tracking-wide">SOS</span>
    </motion.button>
  )
}
