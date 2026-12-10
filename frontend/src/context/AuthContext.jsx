import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { authAPI } from '../utils/api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [initialized, setInitialized] = useState(false)

  const fetchUser = useCallback(async () => {
    const token = localStorage.getItem('token')
    if (!token) {
      setLoading(false)
      setInitialized(true)
      return
    }

    try {
      const response = await authAPI.me()
      setUser(response.data)
    } catch (error) {
      localStorage.removeItem('token')
      setUser(null)
    } finally {
      setLoading(false)
      setInitialized(true)
    }
  }, [])

  useEffect(() => {
    fetchUser()
  }, [fetchUser])

  const login = async (email, password) => {
    const response = await authAPI.login(email, password)
    const { access_token } = response.data
    localStorage.setItem('token', access_token)
    await fetchUser()
    return response.data
  }

  const register = async (data) => {
    const response = await authAPI.register(data)
    const { access_token } = response.data
    localStorage.setItem('token', access_token)
    await fetchUser()
    return response.data
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
  }

  const updateProfile = async (data) => {
    const response = await authAPI.updateProfile(data)
    setUser(response.data)
    return response.data
  }

  const value = {
    user,
    loading,
    initialized,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}