import { motion } from 'motion/react'
import { Trophy, Shield, Zap, Brain } from 'lucide-react'
import Header from '../components/Header.jsx'
import AuthForm from '../components/AuthForm.jsx'
import AnimatedBackground from '../components/AnimatedBackground.jsx'

const benefits = [
  { icon: Brain, title: 'AI Analysis', desc: 'Gemini-powered player comparisons' },
  { icon: Shield, title: 'Private & Secure', desc: 'Your data, your history, encrypted' },
  { icon: Zap, title: 'Instant Results', desc: 'Comprehensive breakdowns in seconds' },
  { icon: Trophy, title: 'Export & Share', desc: 'Download JSON or share with friends' },
]

export default function Login() {
  return (
    <AnimatedBackground className="min-h-screen flex">
      <Header />
      
      <main className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="w-full max-w-md">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div className="flex items-center justify-center gap-2 mb-6">
              <span className="relative">
                <span className="text-[var(--accent)]">F</span>
                <span className="relative z-10">·</span>
                <span className="text-[var(--fg)]">G</span>
              </span>
              <span className="font-bold text-xl">FOOTBALL<span className="text-[var(--accent)]">GPT</span></span>
            </motion.div>
            <h1 className="text-3xl font-bold mb-2">Welcome back</h1>
            <p className="text-[var(--fg-muted)]">Sign in to access your analysis history</p>
          </motion.div>

          <motion.div
            className="card p-6 md:p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <AuthForm mode="login" onSwitch={(mode) => window.location.href = `/${mode}`)} />
          </motion.div>

          <motion.div
            className="mt-8 grid grid-cols-2 gap-4 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border)]"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <div className="w-10 h-10 mx-auto mb-3 rounded-xl bg-[var(--accent-dim)] flex items-center justify-center">
                  <benefit.icon className="w-5 h-5 text-[var(--accent)]" />
                </div>
                <p className="font-medium text-sm">{benefit.title}</p>
                <p className="text-[var(--fg-muted)] text-xs mt-1">{benefit.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>
    </AnimatedBackground>
  )
}