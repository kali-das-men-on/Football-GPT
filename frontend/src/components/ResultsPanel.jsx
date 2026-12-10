import { motion, AnimatePresence } from 'motion/react'
import { RotateCw, Download, Share2, X } from 'lucide-react'
import PlayerCard from './PlayerCard.jsx'
import toast from 'react-hot-toast'

export default function ResultsPanel({ analysis, onNewAnalysis }) {
  if (!analysis) return null

  const { players, overall_summary } = analysis

  const handleShare = async () => {
    const text = `Football GPT Analysis: ${players.map(p => p.name).join(' vs ')}\n\n${overall_summary}`
    try {
      await navigator.share({ title: 'Football GPT Analysis', text })
    } catch {
      await navigator.clipboard.writeText(text)
      toast.success('Copied to clipboard!')
    }
  }

  const handleDownload = () => {
    const data = JSON.stringify(analysis, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `football-gpt-${players.map(p => p.name).join('-')}-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Analysis downloaded!')
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="results"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-6"
      >
        {overall_summary && (
          <motion.div
            className="card p-6 relative overflow-hidden"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            whileHover={{ y: -2 }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent-dim)] rounded-full blur-2xl opacity-50" />
            
            <div className="relative flex items-start gap-3">
              <motion.div
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--accent)] to-[#8dd12a] flex items-center justify-center flex-shrink-0"
                whileHover={{ scale: 1.1, rotate: 6 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <svg className="w-5 h-5 text-[var(--bg)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </motion.div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--accent)] uppercase tracking-wider mb-2">Overall Summary</h3>
                <p className="text-[var(--fg)] leading-relaxed">{overall_summary}</p>
              </div>
            </div>
          </motion.div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="eyebrow"><span className="eyebrow-line" /> PLAYER PROFILES</span>
          </div>
          <div className="flex items-center gap-2">
            <motion.button
              onClick={handleDownload}
              className="btn btn-ghost btn-sm p-2"
              whileTap={{ scale: 0.95 }}
              aria-label="Download analysis"
            >
              <Download className="w-4 h-4" />
            </motion.button>
            <motion.button
              onClick={handleShare}
              className="btn btn-ghost btn-sm p-2"
              whileTap={{ scale: 0.95 }}
              aria-label="Share analysis"
            >
              <Share2 className="w-4 h-4" />
            </motion.button>
            <motion.button
              onClick={onNewAnalysis}
              className="btn btn-secondary btn-sm"
              whileTap={{ scale: 0.98 }}
            >
              <RotateCw className="w-4 h-4 mr-2" />
              <span>New Comparison</span>
            </motion.button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {players.map((player, index) => (
            <PlayerCard key={`${player.name}-${index}`} player={player} index={index} />
          ))}
        </div>

        {!players.length && !overall_summary && (
          <motion.div
            className="card p-12 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <X className="w-12 h-12 mx-auto text-[var(--fg-muted)] mb-4" />
            <h3 className="text-lg font-medium mb-2">No Results</h3>
            <p className="text-[var(--fg-muted)]">The analysis completed but returned no displayable player results.</p>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  )
}