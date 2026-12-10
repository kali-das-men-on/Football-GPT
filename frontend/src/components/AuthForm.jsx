import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, Check } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import toast from 'react-hot-toast'

export default function AuthForm({ mode = 'login', onSwitch }) {
  const { login, register } = useAuth()
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    fullName: '',
  })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const newErrors = {}
    if (!formData.email) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format'
    
    if (mode === 'register') {
      if (!formData.username) newErrors.username = 'Username is required'
      else if (formData.username.length < 3) newErrors.username = 'Username must be at least 3 characters'
      
      if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
      
      if (!formData.password) newErrors.password = 'Password is required'
      else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters'
      
      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
    } else {
      if (!formData.password) newErrors.password = 'Password is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    try {
      if (mode === 'login') {
        await login(formData.email, formData.password)
        toast.success('Welcome back!')
      } else {
        await register({
          email: formData.email,
          username: formData.username,
          full_name: formData.fullName,
          password: formData.password,
        })
        toast.success('Account created successfully!')
      }
    } catch (error) {
      const message = error.response?.data?.detail || 'Authentication failed'
      if (message.includes('Email already registered')) setErrors({ email: message })
      else if (message.includes('Username already taken')) setErrors({ username: message })
      else toast.error(message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const fields = mode === 'login' ? [
    { name: 'email', label: 'Email', type: 'email', icon: Mail, placeholder: 'you@example.com', autoComplete: 'email' },
    { name: 'password', label: 'Password', type: showPassword ? 'text' : 'password', icon: Lock, placeholder: '••••••••', autoComplete: 'current-password', toggle: true },
  ] : [
    { name: 'fullName', label: 'Full Name', type: 'text', icon: User, placeholder: 'John Doe', autoComplete: 'name' },
    { name: 'email', label: 'Email', type: 'email', icon: Mail, placeholder: 'you@example.com', autoComplete: 'email' },
    { name: 'username', label: 'Username', type: 'text', icon: User, placeholder: 'johndoe', autoComplete: 'username' },
    { name: 'password', label: 'Password', type: showPassword ? 'text' : 'password', icon: Lock, placeholder: '••••••••', autoComplete: 'new-password', toggle: true },
    { name: 'confirmPassword', label: 'Confirm Password', type: showPassword ? 'text' : 'password', icon: Lock, placeholder: '••••••••', autoComplete: 'new-password' },
  ]

  return (
    <motion.form
      className="space-y-5"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <AnimatePresence mode="wait">
        {fields.map((field, index) => (
          <motion.div
            key={field.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ delay: index * 0.08, duration: 0.3 }}
            className="relative"
          >
            <label htmlFor={field.name} className="label">
              {field.label}
              {errors[field.name] && <span className="text-[var(--danger)] ml-2 text-sm">{errors[field.name]}</span>}
            </label>
            <div className="relative">
              <field.icon
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--fg-muted)] pointer-events-none"
                aria-hidden="true"
              />
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                autoComplete={field.autoComplete}
                value={formData[field.name]}
                onChange={handleChange}
                disabled={submitting}
                className={`input-field pl-12 pr-12 ${errors[field.name] ? 'border-[var(--danger)]' : ''}`}
              />
              {field.toggle && (
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      <motion.button
        type="submit"
        disabled={submitting}
        className="btn btn-primary w-full py-4 mt-2"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        {submitting ? (
          <>
            <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span>{mode === 'login' ? 'Signing in...' : 'Creating account...'}</span>
          </>
        ) : (
          <>
            <span>{mode === 'login' ? 'Sign in' : 'Create account'}</span>
            <ArrowRight size={18} />
          </>
        )}
      </motion.button>

      <p className="text-center text-[var(--fg-muted)] text-sm">
        {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}
        <button
          type="button"
          onClick={() => onSwitch?.(mode === 'login' ? 'register' : 'login')}
          className="ml-2 text-[var(--accent)] hover:underline font-medium"
        >
          {mode === 'login' ? 'Sign up' : 'Sign in'}
        </button>
      </p>
    </motion.form>
  )
}