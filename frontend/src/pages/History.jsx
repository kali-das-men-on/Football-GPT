import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, BarChart2 } from 'lucide-react'
import Header from '../components/Header.jsx'
import HistoryPanel from '../components/HistoryPanel.jsx'
import ResultsPanel from '../components/ResultsPanel.jsx'
import AnimatedBackground from '../components/AnimatedBackground.jsx'
import { useNavigate } from 'react-router-dom'

export default function History() {
  const navigate = useNavigate()
  const [selectedAnalysis, setSelectedAnalysis] = useState(null)

  const handleViewAnalysis = (analysis) => {
    try {
      const parsed = JSON.parse(analysis.analysis_result)
      setSelectedAnalysis(parsed)
    } catch {
      console.error('Failed to parse analysis')
    }
  }

  const handleBackToHistory = () => {
    setSelectedAnalysis(null)
  }

  return (
    <AnimatedBackground className="min-h-screen">
      <Header />
      
      <main className="flex-1 py-20 px-4">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div
            className="flex items-center gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.button
              onClick={() => navigate('/')}
              className="btn btn-ghost p-2"
              whileTap={{ scale: 0.95 }}
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
            <div>
              <span className="eyebrow"><span className="eyebrow-line" /> ANALYSIS HISTORY</span>
              <h1 className="text-3xl font-bold mt-1">Your comparisons</h1>
            </div>
          </motion.div>

          {selectedAnalysis ? (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <motion.button
                onClick={handleBackToHistory}
                className="btn btn-secondary flex items-center gap-2"
                whileTap={{ scale: 0.98 }}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to History</span>
              </motion.button>
              <ResultsPanel analysis={selectedAnalysis} onNewAnalysis={handleBackToHistory} />
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <HistoryPanel onViewAnalysis={handleViewAnalysis} />
            </motion.div>
          )}
        </div>
      </main>
    </AnimatedBackground>
  )
}