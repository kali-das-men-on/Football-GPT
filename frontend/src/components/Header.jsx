import { motion } from 'motion/react'
import { Menu, X, User, LogOut, Settings, History, Brain, Trophy } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { useNavigate, useLocation } from 'react-router-dom'

export default function Header() {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const navItems = [
    { path: '/', label: 'Compare', icon: Brain },
    { path: '/history', label: 'History', icon: History },
  ]

  const handleLogout = () => {
    logout()
    navigate('/')
    setUserMenuOpen(false)
  }

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-[var(--border)]"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="container mx-auto px-4 md:px-6" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 md:h-18">
          <motion.a
            href="/"
            className="flex items-center gap-2 font-bold text-xl md:text-2xl"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-label="Football GPT Home"
          >
            <span className="relative">
              <span className="text-[var(--accent)]">F</span>
              <span className="relative z-10">·</span>
              <span className="text-[var(--fg)]">G</span>
            </span>
            <span className="hidden sm:inline">FOOTBALL<span className="text-[var(--accent)]">GPT</span></span>
          </motion.a>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <motion.button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive 
                      ? 'text-[var(--accent)] bg-[var(--accent-dim)]' 
                      : 'text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--bg-elevated)]'
                  }`}
                  whileTap={{ scale: 0.97 }}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </motion.button>
              )
            })}
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <motion.div className="relative">
                <motion.button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--bg-elevated)] transition-all"
                  whileTap={{ scale: 0.97 }}
                  aria-expanded={userMenuOpen}
                  aria-haspopup="true"
                >
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[var(--accent)] to-[#8dd12a] flex items-center justify-center font-bold text-[var(--bg)]">
                    {user?.username?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <span className="hidden sm:block">{user?.username}</span>
                </motion.button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-full mt-2 w-48 glass-strong rounded-xl border border-[var(--border)] py-2 shadow-lg z-50"
                    >
                      <div className="px-4 py-3 border-b border-[var(--border)]">
                        <p className="font-medium truncate">{user?.full_name || user?.username}</p>
                        <p className="text-xs text-[var(--fg-muted)] truncate">{user?.email}</p>
                      </div>
                      
                      <motion.button
                        onClick={() => { navigate('/history'); setUserMenuOpen(false); }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--bg-elevated)] transition-colors"
                        whileTap={{ scale: 0.98 }}
                      >
                        <History className="w-4 h-4" />
                        History
                      </motion.button>
                      
                      <motion.button
                        onClick={() => { navigate('/settings'); setUserMenuOpen(false); }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--bg-elevated)] transition-colors"
                        whileTap={{ scale: 0.98 }}
                      >
                        <Settings className="w-4 h-4" />
                        Settings
                      </motion.button>
                      
                      <div className="border-t border-[var(--border)] my-1" />
                      
                      <motion.button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--danger)] hover:bg-[var(--danger-dim)] transition-colors"
                        whileTap={{ scale: 0.98 }}
                      >
                        <LogOut className="w-4 h-4" />
                        Sign out
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <motion.button
                  onClick={() => navigate('/login')}
                  className="btn btn-ghost px-4 py-2"
                  whileTap={{ scale: 0.97 }}
                >
                  Sign in
                </motion.button>
                <motion.button
                  onClick={() => navigate('/register')}
                  className="btn btn-primary px-5 py-2"
                  whileTap={{ scale: 0.97 }}
                >
                  Get Started
                </motion.button>
              </div>
            )}

            <motion.button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-2 rounded-lg text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--bg-elevated)]"
              whileTap={{ scale: 0.9 }}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </motion.button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[var(--bg)]/95 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-72 glass-strong border-l border-[var(--border)] p-6 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-bold text-xl">Menu</span>
                <motion.button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-lg hover:bg-[var(--bg-elevated)]"
                  whileTap={{ scale: 0.9 }}
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>

              <nav className="flex-1 space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon
                  const isActive = location.pathname === item.path
                  return (
                    <motion.button
                      key={item.path}
                      onClick={() => { navigate(item.path); setMobileOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium transition-all ${
                        isActive 
                          ? 'text-[var(--accent)] bg-[var(--accent-dim)]' 
                          : 'text-[var(--fg)] hover:bg-[var(--bg-elevated)]'
                      }`}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </motion.button>
                  )
                })}
              </nav>

              {isAuthenticated ? (
                <div className="border-t border-[var(--border)] pt-4 space-y-2">
                  <motion.button
                    onClick={() => { navigate('/history'); setMobileOpen(false); }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium text-[var(--fg)] hover:bg-[var(--bg-elevated)]"
                    whileTap={{ scale: 0.98 }}
                  >
                    <History className="w-5 h-5" />
                    History
                  </motion.button>
                  <motion.button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium text-[var(--danger)] hover:bg-[var(--danger-dim)]"
                    whileTap={{ scale: 0.98 }}
                  >
                    <LogOut className="w-5 h-5" />
                    Sign out
                  </motion.button>
                </div>
              ) : (
                <div className="border-t border-[var(--border)] pt-4 space-y-2">
                  <motion.button
                    onClick={() => { navigate('/login'); setMobileOpen(false); }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium text-[var(--fg)] hover:bg-[var(--bg-elevated)]"
                    whileTap={{ scale: 0.98 }}
                  >
                    <User className="w-5 h-5" />
                    Sign in
                  </motion.button>
                  <motion.button
                    onClick={() => { navigate('/register'); setMobileOpen(false); }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-bold text-[var(--bg)] bg-[var(--accent)] hover:bg-[#e6ff7a]"
                    whileTap={{ scale: 0.98 }}
                  >
                    <Trophy className="w-5 h-5" />
                    Get Started
                  </motion.button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}