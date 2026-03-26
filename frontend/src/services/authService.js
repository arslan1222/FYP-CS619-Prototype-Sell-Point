import api from './api'

export const authService = {
  async register(userData) {
    try {
      const response = await api.post('/auth/register', userData)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: 'Registration failed' }
    }
  },

  async login(credentials) {
    try {
      const response = await api.post('/auth/login', credentials)
      if (response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user))
        // In production, you'd receive a token from backend
        // localStorage.setItem('token', response.data.token)
      }
      return response.data
    } catch (error) {
      throw error.response?.data || { message: 'Login failed' }
    }
  },

  async forgotPassword(email) {
    try {
      const response = await api.post('/auth/forgot-password', { email })
      return response.data
    } catch (error) {
      throw error.response?.data || { message: 'Request failed' }
    }
  },

  async resetPassword(data) {
    try {
      const response = await api.post('/auth/reset-password', data)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: 'Password reset failed' }
    }
  },

  async checkEmail(email) {
    try {
      const response = await api.get(`/auth/check-email/${email}`)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: 'Check failed' }
    }
  },

  async getProfile(email) {
    try {
      const response = await api.get(`/user/profile/${email}`)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch profile' }
    }
  },

  logout() {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  },

  getCurrentUser() {
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
  }
}