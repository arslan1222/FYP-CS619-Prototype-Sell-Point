import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { authService } from '../../services/authService'
import InputField from '../common/InputField'
import Button from '../common/Button'
import Alert from '../common/Alert'

const ForgotPassword = () => {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [debugLink, setDebugLink] = useState('')
  const [emailSent, setEmailSent] = useState(false)

  const onSubmit = async (data) => {
    try {
      setLoading(true)
      setError('')
      setDebugLink('')
      
      const response = await authService.forgotPassword(data.email)
      console.log('Forgot password response:', response)
      
      setMessage('If your email exists in our system, you will receive a password reset link.')
      setEmailSent(true)
      
      // Check if backend returned a debug link (in development mode)
      if (response.debugLink) {
        setDebugLink(response.debugLink)
      }
      
    } catch (err) {
      console.error('Forgot password error:', err)
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleResend = () => {
    setEmailSent(false)
    setMessage('')
    setDebugLink('')
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Forgot Password</h2>
      <p className="text-gray-600 text-center mb-8">
        Enter your email address and we'll send you a link to reset your password.
      </p>
      
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {message && <Alert type="success" message={message} />}
      
      {/* Debug Link - Shows in development mode */}
      {debugLink && (
        <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm font-medium text-yellow-800 mb-2">
            🔧 Development Mode - Reset Link:
          </p>
          <a 
            href={debugLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-600 break-all hover:underline"
          >
            {debugLink}
          </a>
          <p className="text-xs text-gray-600 mt-2">
            Click the link to reset your password (this link only appears in development)
          </p>
        </div>
      )}
      
      {!emailSent ? (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6">
          <InputField
            label="Email"
            type="email"
            name="email"
            register={register}
            rules={{ 
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address'
              }
            }}
            error={errors.email}
            placeholder="Enter your email"
          />
          
          <Button type="submit" variant="primary" loading={loading} className="w-full">
            Send Reset Link
          </Button>
        </form>
      ) : (
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 mb-4">
            Didn't receive the email? Check your spam folder or
          </p>
          <button
            onClick={handleResend}
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            Try another email address
          </button>
        </div>
      )}
      
      <div className="text-center mt-4">
        <Link to="/login" className="text-primary-600 hover:text-primary-700">
          Back to Login
        </Link>
      </div>
    </div>
  )
}

export default ForgotPassword