import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { authService } from '../../services/authService'
import InputField from '../common/InputField'
import Button from '../common/Button'
import Alert from '../common/Alert'

const ResetPassword = () => {
  const [searchParams] = useSearchParams()
  const { register, handleSubmit, watch, formState: { errors } } = useForm()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [validating, setValidating] = useState(true)
  const navigate = useNavigate()

  const email = searchParams.get('email')
  const token = searchParams.get('token')
  const newPassword = watch('newPassword')

  useEffect(() => {
    // Validate that we have both email and token
    if (!email || !token) {
      setError('Invalid password reset link. Please request a new one.')
    }
    setValidating(false)
  }, [email, token])

  const onSubmit = async (data) => {
    try {
      setLoading(true)
      setError('')
      
      console.log('Resetting password for:', email)
      console.log('Token:', token)
      
      const response = await authService.resetPassword({
        email,
        token,
        newPassword: data.newPassword,
        confirmPassword: data.confirmPassword
      })
      
      console.log('Reset password response:', response)
      
      setSuccess('Password reset successful! Redirecting to login...')
      setTimeout(() => {
        navigate('/login')
      }, 3000)
      
    } catch (err) {
      console.error('Reset password error:', err)
      setError(err.message || 'Failed to reset password. The link may have expired.')
    } finally {
      setLoading(false)
    }
  }

  if (validating) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
        Reset Your Password
      </h2>
      
      {email && (
        <p className="text-center text-sm text-gray-600 mb-6">
          Resetting password for: <span className="font-medium">{email}</span>
        </p>
      )}
      
      {error && (
        <div className="space-y-4">
          <Alert type="error" message={error} />
          <div className="text-center">
            <Link 
              to="/forgot-password"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Request New Reset Link
            </Link>
          </div>
        </div>
      )}
      
      {success && <Alert type="success" message={success} />}
      
      {!error && !success && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <InputField
            label="New Password"
            type="password"
            name="newPassword"
            register={register}
            rules={{ 
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters'
              },
              pattern: {
                value: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/,
                message: 'Password must contain at least one letter and one number'
              }
            }}
            error={errors.newPassword}
            placeholder="Enter new password"
          />
          
          <InputField
            label="Confirm New Password"
            type="password"
            name="confirmPassword"
            register={register}
            rules={{ 
              required: 'Please confirm your password',
              validate: value => value === newPassword || 'Passwords do not match'
            }}
            error={errors.confirmPassword}
            placeholder="Confirm new password"
          />
          
          <Button 
            type="submit" 
            variant="primary" 
            loading={loading} 
            className="w-full"
          >
            Reset Password
          </Button>
        </form>
      )}
      
      <div className="text-center mt-6">
        <Link 
          to="/login" 
          className="text-sm text-primary-600 hover:text-primary-700"
        >
          ← Back to Login
        </Link>
      </div>
    </div>
  )
}

export default ResetPassword