import { useState } from 'react'
import { motion } from 'motion/react'
import { Search, X, UserPlus, Sparkles } from 'lucide-react'
import { useAnalysis } from '../hooks/useAnalysis.js'

const SUGGESTIONS = [
  'Lionel Messi', 'Cristiano Ronaldo', 'Kylian Mbappé', 'Erling Haaland',
  'Kevin De Bruyne', 'Vinícius Júnior', 'Jude Bellingham', 'Harry Kane',
  'Mohamed Salah', 'Robert Lewandowski', 'Luka Modrić', 'Toni Kroos'
]

export default function AnalysisForm() {
  const { analyze, analyzing, analysis, clearAnalysis } = useAnalysis()
  const [input, setInput] = useState('')
  const [selectedPlayers, setSelectedPlayers] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [focused, setFocused] = useState(false)

  const filteredSuggestions = SUGGESTIONS.filter(
    p => !selectedPlayers.includes(p) && p.toLowerCase().includes(input.toLowerCase())
  )

  const handleInputChange = (e) => {
    const value = e.target.value
    setInput(value)
    setShowSuggestions(value.length > 0)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && input.trim()) {
      addPlayer(input.trim())
    } else if (e.key === 'Comma' && input.trim()) {
      e.preventDefault()
      addPlayer(input.trim())
    }
  }

  const addPlayer = (name) => {
    if (!selectedPlayers.includes(name) && selectedPlayers.length < 8) {
      setSelectedPlayers(prev => [...prev, name])
      setInput('')
      setShowSuggestions(false)
    }
  }

  const removePlayer = (name) => {
    setSelectedPlayers(prev => prev.filter(p => p !== name))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) addPlayer(input.trim())
    if (selectedPlayers.length > 0) {
      analyze(selectedPlayers)
    }
  }

  const handleSuggestionClick = (name) => {
    addPlayer(name)
  }

  return (
    <motion.div className="card p-6 relative overflow-hidden" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="absolute top-0 right-0 w-48 h-48 bg-[var(--accent-dim)] rounded-full blur-3xl opacity-30" />
      
      <div className="relative">
        <div className="flex items-center gap-2 mb-2">
          <span className="eyebrow"><span className="eyebrow-line" /> INPUT / PLAYERS</span>
          <span className="text-xs text-[var(--fg-muted)] mono">01 — {selectedPlayers.length} / 08</span>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--fg-muted)] pointer-events-none" aria-hidden="true" />
            <input
              type="text"
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 200)}
              placeholder={selectedPlayers.length === 0 ? 'Lionel Messi, Kylian Mbappé...' : 'Add another player...'}
              disabled={analyzing || selectedPlayers.length >= 8}
              className="input-field pl-12 pr-12 py-4 text-lg field-focus"
              aria-label="Player names"
              aria-describedby="input-hint"
            />
            {input && !analyzing && (
              <motion.button
                type="button"
                onClick={() => setInput('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--fg-muted)] hover:text-[var(--danger)] transition-colors"
                whileTap={{ scale: 0.9 }}
                aria-label="Clear input"
              >
                <X size={20} />
              </motion.button>
            )}
            {analyzing && (
              <motion.div
                className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-[var(--accent)]"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span className="text-sm mono">Analyzing...</span>
              </motion.div>
            )}
          </div>

          <AnimatePresence>
            {focused && filteredSuggestions.length > 0 && selectedPlayers.length < 8 && (
              <motion.ul
                className="absolute top-full left-0 right-0 mt-2 glass-strong rounded-xl border border-[var(--border)] py-2 shadow-lg z-10 max-h-60 overflow-auto"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {filteredSuggestions.map((player) => (
                  <motion.li
                    key={player}
                    onClick={() => handleSuggestionClick(player)}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-[var(--accent-dim)] cursor-pointer transition-colors"
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[var(--accent)] to-[#8dd12a] flex items-center justify-center font-mono text-sm font-bold text-[var(--bg)]" />
                    <span className="font-medium">{player}</span>
                    <UserPlus className="w-4 h-4 text-[var(--fg-muted)] ml-auto" />
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>

          <div className="flex flex-wrap gap-2" id="input-hint">
            {selectedPlayers.map((player, index) => (
              <motion.span
                key={`${player}-${index}`}
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -10 }}
                className="flex items-center gap-2 px-3 py-1.5 bg-[var(--bg-elevated)] border border-[var(--border)] rounded-full text-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>{player}</span>
                <motion.button
                  onClick={() => removePlayer(player)}
                  className="w-5 h-5 flex items-center justify-center rounded-full hover:bg-[var(--danger-dim)] hover:text-[var(--danger)] transition-colors"
                  whileTap={{ scale: 0.8 }}
                  aria-label={`Remove ${player}`}
                >
                  <X size={12} />
                </motion.button>
              </motion.span>
            ))}
          </div>

          <motion.button
            type="submit"
            disabled={analyzing || selectedPlayers.length === 0}
            className="btn btn-primary w-full py-4 mt-2"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            {analyzing ? (
              <>
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Analyzing {selectedPlayers.length} players...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Run Analysis</span>
              </>
            )}
          </motion.button>
        </form>

        <p className="mt-4 text-center text-xs text-[var(--fg-muted)]">
          <span className="flex items-center justify-center gap-1 mx-auto mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            <span>Powered by TheSportsDB + Gemini AI</span>
          </span>
          {selectedPlayers.length >= 8 && <span className="text-[var(--danger)]">Maximum 8 players reached</span>}
        </p>
      </div>
    </motion.div>
  )
}