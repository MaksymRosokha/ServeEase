import { useEffect, useState } from 'react'
import api from '../api'
import {
  clearTokens,
  getRefreshToken,
  hasStoredTokens,
  setTokens,
} from '../authStorage'
import { AuthContext } from './AuthContext'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const handleForcedLogout = () => setUser(null)
    window.addEventListener('serveease:auth-logout', handleForcedLogout)
    return () => window.removeEventListener('serveease:auth-logout', handleForcedLogout)
  }, [])

  useEffect(() => {
    let active = true

    async function restoreSession() {
      if (!hasStoredTokens()) {
        setLoading(false)
        return
      }

      try {
        const { data } = await api.get('/auth/me')
        if (active) {
          setUser(data)
        }
      } catch {
        clearTokens()
        if (active) {
          setUser(null)
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    restoreSession()

    return () => {
      active = false
    }
  }, [])

  const login = async (credentials) => {
    const { data: tokens } = await api.post('/auth/login', credentials)
    setTokens(tokens)

    try {
      const { data: profile } = await api.get('/auth/me')
      setUser(profile)
      return profile
    } catch (error) {
      clearTokens()
      setUser(null)
      throw error
    }
  }

  const registerCustomer = async (payload) => {
    const { data } = await api.post('/auth/register/customer', payload)
    return data
  }

  const updateProfile = async (payload) => {
    const { data } = await api.put('/auth/me', payload)
    setUser(data)
    return data
  }

  const uploadAvatar = async (file) => {
    const formData = new FormData()
    formData.append('file', file)
    const { data } = await api.post('/auth/me/avatar', formData)
    return data.avatarUrl
  }

  const logout = async () => {
    const refreshToken = getRefreshToken()

    try {
      if (refreshToken) {
        await api.post('/auth/logout', { refreshToken })
      }
    } catch {
      // Clear the local session even if the server is unavailable.
    } finally {
      clearTokens()
      setUser(null)
    }
  }

  const value = {
    user,
    loading,
    login,
    registerCustomer,
    updateProfile,
    uploadAvatar,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
