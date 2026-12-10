import { motion } from 'motion/react'
import { TrendingUp, TrendingDown, Minus, Star, Award } from 'lucide-react'

export default function PlayerCard({ player, index }) {
  const score = player.score ?? 0
  const getScoreColor = () => {
    if (score >= 8) return 'text-[var(--accent)]'
    if (score >= 6) return 'text-[var(--fg)]'
    if (score >= 4) return 'text-[var(--fg-muted)]'
    return 'text-[var(--danger)]'
  }

  const getScoreIcon = () => {
    if (score >= 8) return <TrendingUp className="w-4 h-4" />
    if (score >= 6) return <Minus className="w-4 h-4" />
    if (score >= 4) return <TrendingDown className="w-4 h-4" />
    return <TrendingDown className="w-4 h-4 text-[var(--danger)]" />
  }

  return (
    <motion.article
      className="player-card card p-6 relative overflow-hidden"
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, boxShadow: 'var(--shadow-lg)' }}
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--accent-dim)] rounded-full blur-2xl opacity-50" />
      
      <div className="relative flex items-start gap-4">
        <motion.div
          className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[#8dd12a] flex items-center justify-center font-mono text-xl md:text-2xl font-bold text-[var(--bg)] shadow-lg"
          whileHover={{ scale: 1.05, rotate: 2 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          {player.name.charAt(0).toUpperCase()}
        </motion.div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-3 flex-wrap">
            <h3 className="text-lg md:text-xl font-bold truncate">{player.name}</h3>
            <motion.span
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-mono font-semibold ${getScoreColor()} ${score >= 8 ? 'bg-[var(--accent-dim)]' : ''}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 + index * 0.1, type: 'spring', stiffness: 500 }}
            >
              <Star className="w-3.5 h-3.5" />
              <span>{score.toFixed(1)}</span>
            </motion.span>
            {score >= 8.5 && (
              <motion.span
                className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium text-[var(--accent)] bg-[var(--accent-dim)]"
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5 + index * 0.1, type: 'spring', stiffness: 500 }}
              >
                <Award className="w-3 h-3" />
                ELITE
              </motion.span>
            )}
          </div>
          
          <p className="mt-3 text-[var(--fg-muted)] leading-relaxed line-clamp-4">{player.summary}</p>
        </div>
      </div>

      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.6 + index * 0.1, duration: 0.8, ease: 'easeOut' }}
        style={{
          transformOrigin: 'left',
          background: score >= 8 
            ? 'linear-gradient(90deg, var(--accent), #8dd12a)' 
            : score >= 6 
              ? 'linear-gradient(90deg, var(--fg), var(--fg-muted))' 
              : 'linear-gradient(90deg, var(--fg-muted), var(--danger))',
        }}
      />
    </motion.article>
  )
}