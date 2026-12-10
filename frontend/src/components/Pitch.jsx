import { motion } from 'motion/react'

const playerPositions = [
  { x: 15, y: 50, number: '10', delay: 0 },
  { x: 25, y: 30, number: '7', delay: 0.5 },
  { x: 25, y: 70, number: '9', delay: 1 },
  { x: 45, y: 20, number: '11', delay: 1.5 },
  { x: 45, y: 80, number: '8', delay: 2 },
  { x: 65, y: 50, number: '6', delay: 2.5 },
]

export default function Pitch({ className = '', animated = true }) {
  return (
    <motion.div
      className={`relative aspect-[1.8] max-w-md mx-auto ${className}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d1a0d] via-[#0a140a] to-[#0d1a0d] rounded-2xl" />
      
      <svg className="absolute inset-0" viewBox="0 0 360 200" preserveAspectRatio="none">
        <defs>
          <linearGradient id="pitchGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0f1f0f" />
            <stop offset="100%" stopColor="#0a140a" />
          </linearGradient>
        </defs>
        <rect width="360" height="200" fill="url(#pitchGradient)" rx="16" />
        
        <g stroke="#2a4a2a" strokeWidth="1.5" fill="none">
          <rect x="12" y="12" width="336" height="176" rx="8" />
          <line x1="180" y1="12" x2="180" y2="188" />
          <circle cx="180" cy="100" r="24" />
          <circle cx="180" cy="100" r="3" fill="#2a4a2a" />
          
          <rect x="12" y="62" width="20" height="76" rx="0 4 4 0" />
          <rect x="12" y="80" width="8" height="40" rx="0 2 2 0" />
          <circle cx="20" cy="100" r="3" fill="#2a4a2a" />
          
          <rect x="328" y="62" width="20" height="76" rx="4 0 0 4" />
          <rect x="340" y="80" width="8" height="40" rx="2 0 0 2" />
          <circle cx="340" cy="100" r="3" fill="#2a4a2a" />
        </g>
        
        <g stroke="#3a5a3a" strokeWidth="0.8" strokeDasharray="4,4" fill="none">
          <line x1="12" y1="100" x2="348" y2="100" />
        </g>
      </svg>

      {animated && playerPositions.map((pos, i) => (
        <motion.div
          key={pos.number}
          className="absolute player-dot"
          style={{
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            transform: 'translate(-50%, -50%)',
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            y: [0, -8, 0],
          }}
          transition={{
            duration: 3 + i * 0.3,
            delay: pos.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div className="relative w-7 h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-[#D6FF61] to-[#8dd12a] flex items-center justify-center font-mono text-xs md:text-sm font-bold text-[#08080a] shadow-lg">
            {pos.number}
            <motion.div
              className="absolute -inset-1 rounded-full border border-[#D6FF61]"
              animate={{ scale: [1, 1.4], opacity: [0.6, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
            />
          </div>
        </motion.div>
      ))}

      <motion.svg
        className="absolute inset-0 pointer-events-none"
        viewBox="0 0 360 200"
        preserveAspectRatio="none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <path
          d="M 54 100 Q 100 30 180 80 T 306 100"
          stroke="#D6FF61"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="120"
          strokeDashoffset="120"
          initial={{ strokeDashoffset: 120 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 2, delay: 2, ease: 'easeInOut' }}
        />
        <path
          d="M 54 100 Q 120 170 180 120 T 306 100"
          stroke="#D6FF61"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="140"
          strokeDashoffset="140"
          initial={{ strokeDashoffset: 140 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 2.5, delay: 2.5, ease: 'easeInOut' }}
        />
      </motion.svg>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 opacity-40 text-xs mono">
        <span>TACTICAL VIEW</span>
        <span className="w-1 h-1 rounded-full bg-current animate-pulse" />
        <span>LIVE DATA</span>
      </div>
    </motion.div>
  )
}