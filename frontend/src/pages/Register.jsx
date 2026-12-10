import { motion } from 'motion/react'
import { Trophy, Shield, Zap, Brain, ArrowRight } from 'lucide-react'
import Header from '../components/Header.jsx'
import AuthForm from '../components/AuthForm.jsx'
import AnimatedBackground from '../components/AnimatedBackground.jsx'

const benefits = [
  { icon: Brain, title: 'AI Analysis', desc: 'Gemini-powered player comparisons' },
  { icon: Shield, title: 'Private & Secure', desc: 'Your data, your history, encrypted' },
  { icon: Zap, title: 'Instant Results', desc: 'Comprehensive breakdowns in seconds' },
  { icon: Trophy, title: 'Export & Share', desc: 'Download JSON or share with friends' },
]

export default function Register() {
  return (
    <AnimatedBackground className="min-h-screen flex">
      <Header />
      
      <main className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="w-full max-w-lg">
          <motion.div
            className="text-center mb-8"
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
            <h1 className="text-3xl font-bold mb-2">Create your account</h1>
            <p className="text-[var(--fg-muted)]">Join Football GPT and start comparing players</p>
          </motion.div>

          <motion.div
            className="card p-6 md:p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <AuthForm mode="register" onSwitch={(mode) => window.location.href = `/${mode}`} />
          </motion.div>

          <motion.div
            className="mt-6 grid grid-cols-2 gap-3 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border)]"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <div className="w-8 h-8 mx-auto mb-2 rounded-lg bg-[var(--accent-dim)] flex items-center justify-center">
                  <benefit.icon className="w-4 h-4 text-[var(--accent)]" />
                </div>
                <p className="font-medium text-xs">{benefit.title}</p>
                <p className="text-[var(--fg-muted)] text-[11px] mt-0.5">{benefit.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.p
            className="mt-6 text-center text-xs text-[var(--fg-muted)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            By creating an account, you agree to our{' '}
            <a href="#" className="text-[var(--accent)] hover:underline">Terms of Service</a>
            {' '}and{' '}
            <a href="#" className="text-[var(--accent)] hover:underline">Privacy Policy</a>
          </motion.p>
        </div>
      </main>
    </AnimatedBackground>
  )
}