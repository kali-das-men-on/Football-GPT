import { motion } from 'motion/react'
import { ArrowRight, Sparkles, BarChart2, Users, Shield, Zap } from 'lucide-react'
import Header from '../components/Header.jsx'
import Pitch from '../components/Pitch.jsx'
import AnalysisForm from '../components/AnalysisForm.jsx'
import ResultsPanel from '../components/ResultsPanel.jsx'
import AnimatedBackground from '../components/AnimatedBackground.jsx'
import { useAnalysis } from '../hooks/useAnalysis.js'

const features = [
  { icon: Sparkles, title: 'AI-Powered Analysis', detail: 'Gemini AI analyzes player stats and generates contextual comparisons' },
  { icon: BarChart2, title: 'Live Statistics', detail: 'Real-time data from TheSportsDB covering 10,000+ players worldwide' },
  { icon: Users, title: 'Multi-Player Compare', detail: 'Compare up to 8 players side-by-side with impact scores' },
  { icon: Shield, title: 'Personal History', detail: 'Your analyses saved securely, accessible only to you' },
  { icon: Zap, title: 'Instant Results', detail: 'Get comprehensive breakdowns in seconds, not minutes' },
  { icon: ArrowRight, title: 'Export & Share', detail: 'Download JSON or share insights with fellow fans' },
]

export default function Home() {
  const { analysis, clearAnalysis } = useAnalysis()

  return (
    <AnimatedBackground className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="section pt-28 pb-16 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-2 gap-12 items-center">
              <motion.div
                className="hero-content"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div className="flex items-center gap-2 mb-6">
                  <span className="eyebrow"><span className="eyebrow-line" /> THE BEAUTIFUL GAME, DECODED</span>
                </motion.div>
                
                <motion.h1
                  className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                >
                  Beyond the<br />
                  <span className="gradient-text">scoreline.</span>
                </motion.h1>
                
                <motion.p
                  className="text-lg md:text-xl text-[var(--fg-muted)] max-w-xl mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  Football intelligence that brings player data and AI analysis together. 
                  Compare the greats, challenge the narratives, see the game differently.
                </motion.p>
                
                <motion.div
                  className="flex flex-wrap gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  <span className="flex items-center gap-2 px-4 py-2 bg-[var(--bg-card)] border border-[var(--border)] rounded-full text-sm">
                    <Sparkles className="w-4 h-4 text-[var(--accent)]" />
                    AI Analysis
                  </span>
                  <span className="flex items-center gap-2 px-4 py-2 bg-[var(--bg-card)] border border-[var(--border)] rounded-full text-sm">
                    <BarChart2 className="w-4 h-4 text-[var(--accent)]" />
                    Live Stats
                  </span>
                  <span className="flex items-center gap-2 px-4 py-2 bg-[var(--bg-card)] border border-[var(--border)] rounded-full text-sm">
                    <Shield className="w-4 h-4 text-[var(--accent)]" />
                    Private & Secure
                  </span>
                </motion.div>
              </motion.div>

              <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <Pitch animated={true} className="max-w-xl mx-auto" />
              </motion.div>
            </div>
          </div>
        </section>

        <section className="section" id="compare">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              className="text-center max-w-2xl mx-auto mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              <span className="eyebrow"><span className="eyebrow-line" /> THE COMPARISON LAB</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Make your case.</h2>
              <p className="text-[var(--fg-muted)] text-lg">Two or more players. One deeper conversation.</p>
            </motion.div>

            <motion.div
              className="grid lg:grid-2 gap-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <AnalysisForm />
              
              <motion.div className="relative">
                <div className="sticky top-24">
                  <ResultsPanel analysis={analysis} onNewAnalysis={clearAnalysis} />
                </div>
                
                {analysis && (
                  <motion.div
                    className="absolute -bottom-8 left-1/2 -translate-x-1/2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <div className="flex items-center gap-2 px-4 py-2 bg-[var(--bg-card)] border border-[var(--border)] rounded-full text-sm text-[var(--fg-muted)]">
                      <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
                      <span>Analysis complete — {analysis.players.length} players compared</span>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="section bg-[var(--bg-elevated)]/50">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              className="text-center max-w-2xl mx-auto mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <span className="eyebrow"><span className="eyebrow-line" /> WHY FOOTBALL GPT</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2">Built for the love of the game.</h2>
            </motion.div>

            <motion.div className="grid md:grid-2 lg:grid-3 gap-6">
              {features.map((feature, index) => (
                <motion.article
                  key={feature.title}
                  className="card p-6 group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  whileHover={{ y: -6, boxShadow: 'var(--shadow-lg)' }}
                >
                  <div className="w-11 h-11 rounded-xl bg-[var(--accent-dim)] flex items-center justify-center mb-4 group-hover:bg-[var(--accent)] transition-colors">
                    <feature.icon className="w-6 h-6 text-[var(--accent)] group-hover:text-[var(--bg)] transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-[var(--fg-muted)]">{feature.detail}</p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>
      </main>

      <motion.footer
        className="border-t border-[var(--border)] py-12 px-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <motion.a
              href="/"
              className="flex items-center gap-2 font-bold text-xl"
              whileHover={{ scale: 1.02 }}
            >
              <span className="relative">
                <span className="text-[var(--accent)]">F</span>
                <span className="relative z-10">·</span>
                <span className="text-[var(--fg)]">G</span>
              </span>
              <span>FOOTBALL<span className="text-[var(--accent)]">GPT</span></span>
            </motion.a>
            
            <p className="text-[var(--fg-muted)] text-sm">BUILT FOR THE LOVE OF THE GAME</p>
            
            <p className="text-[var(--fg-muted)] text-sm mono">DATA × CONTEXT × INTELLIGENCE</p>
          </div>
        </div>
      </motion.footer>
    </AnimatedBackground>
  )
}