import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, User, Mail, Lock, Save, Check, AlertCircle } from 'lucide-react'
import Header from '../components/Header.jsx'
import AnimatedBackground from '../components/AnimatedBackground.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function Settings() {
  const { user, updateProfile } = useAuth()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    full_name: user?.full_name || '',
    email: user?.email || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const validate = () => {
    const newErrors = {}
    if (!formData.full_name.trim()) newErrors.full_name = 'Full name is required'
    if (!formData.email) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format'
    
    if (formData.newPassword) {
      if (formData.newPassword.length < 8) newErrors.newPassword = 'Password must be at least 8 characters'
      if (formData.newPassword !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
      if (!formData.currentPassword) newErrors.currentPassword = 'Current password is required to change password'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setSaving(true)
    try {
      const updateData = {
        full_name: formData.full_name,
      }
      
      if (formData.newPassword) {
        updateData.password = formData.newPassword
      }
      
      await updateProfile(updateData)
      toast.success('Profile updated successfully!')
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
      setFormData(prev => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }))
    } catch (error) {
      const message = error.response?.data?.detail || 'Failed to update profile'
      if (message.includes('Email already registered')) setErrors({ email: message })
      else toast.error(message)
    } finally {
      setSaving(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  return (
    <AnimatedBackground className="min-h-screen">
      <Header />
      
      <main className="flex-1 py-20 px-4">
        <div className="container mx-auto px-4 md:px-6 max-w-2xl">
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
              <span className="eyebrow"><span className="eyebrow-line" /> SETTINGS</span>
              <h1 className="text-3xl font-bold mt-1">Profile Settings</h1>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="card p-6 md:p-8 space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <div className="flex items-center gap-4 p-4 bg-[var(--bg-elevated)] rounded-xl">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[#8dd12a] flex items-center justify-center font-bold text-2xl text-[var(--bg)] flex-shrink-0">
                {user?.username?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div>
                <p className="font-bold text-lg">{user?.full_name || user?.username}</p>
                <p className="text-[var(--fg-muted)] text-sm">{user?.email}</p>
                <p className="text-[var(--accent)] text-xs mt-1 font-medium">{user?.is_superuser ? 'Administrator' : 'Member'}</p>
              </div>
            </div>

            <div className="border-t border-[var(--border)] pt-6" />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Profile Information</h3>
              
              <div>
                <label htmlFor="full_name" className="label">Full Name</label>
                <input
                  id="full_name"
                  name="full_name"
                  type="text"
                  value={formData.full_name}
                  onChange={handleChange}
                  className={`input-field ${errors.full_name ? 'border-[var(--danger)]' : ''}`}
                  disabled={saving}
                />
                {errors.full_name && <p className="text-[var(--danger)] text-sm mt-1">{errors.full_name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="label">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`input-field ${errors.email ? 'border-[var(--danger)]' : ''}`}
                  disabled={saving}
                />
                {errors.email && <p className="text-[var(--danger)] text-sm mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="border-t border-[var(--border)] pt-6" />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Change Password</h3>
              <p className="text-[var(--fg-muted)] text-sm">Leave blank to keep current password</p>
              
              <div>
                <label htmlFor="currentPassword" className="label">Current Password</label>
                <input
                  id="currentPassword"
                  name="currentPassword"
                  type="password"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  className={`input-field ${errors.currentPassword ? 'border-[var(--danger)]' : ''}`}
                  disabled={saving}
                  autoComplete="current-password"
                />
                {errors.currentPassword && <p className="text-[var(--danger)] text-sm mt-1">{errors.currentPassword}</p>}
              </div>

              <div>
                <label htmlFor="newPassword" className="label">New Password</label>
                <input
                  id="newPassword"
                  name="newPassword"
                  type="password"
                  value={formData.newPassword}
                  onChange={handleChange}
                  className={`input-field ${errors.newPassword ? 'border-[var(--danger)]' : ''}`}
                  disabled={saving}
                  autoComplete="new-password"
                />
                {errors.newPassword && <p className="text-[var(--danger)] text-sm mt-1">{errors.newPassword}</p>}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="label">Confirm New Password</label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`input-field ${errors.confirmPassword ? 'border-[var(--danger)]' : ''}`}
                  disabled={saving}
                  autoComplete="new-password"
                />
                {errors.confirmPassword && <p className="text-[var(--danger)] text-sm mt-1">{errors.confirmPassword}</p>}
              </div>
            </div>

            <div className="border-t border-[var(--border)] pt-6" />

            <motion.button
              type="submit"
              disabled={saving}
              className="btn btn-primary w-full py-4"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              {saving ? (
                <>
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Saving...</span>
                </>
              ) : saved ? (
                <>
                  <Check className="w-5 h-5" />
                  <span>Saved!</span>
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  <span>Save Changes</span>
                </>
              )}
            </motion.button>
          </motion.form>

          <motion.div
            className="mt-6 p-4 rounded-xl bg-[var(--danger-dim)] border border-[var(--danger)]/30"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[var(--danger)] flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[var(--danger)]">Danger Zone</p>
                <p className="text-[var(--fg-muted)] text-sm mt-1">
                  Once deleted, your account and all analysis history cannot be recovered.
                </p>
                <motion.button
                  onClick={() => { if (confirm('Are you sure you want to delete your account? This cannot be undone.')) toast.error('Account deletion not implemented yet') }}
                  className="btn btn-danger btn-sm mt-3"
                  whileTap={{ scale: 0.98 }}
                >
                  Delete Account
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </AnimatedBackground>
  )
}