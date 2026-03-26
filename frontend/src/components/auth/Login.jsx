import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import InputField from '../common/InputField'
import Button from '../common/Button'
import Alert from '../common/Alert'

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const onSubmit = async (data) => {
    try {
      setLoading(true)
      setError('')
      await login(data)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Login</h2>
      
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      
      <form onSubmit={handleSubmit(onSubmit)}>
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
        
        <InputField
          label="Password"
          type="password"
          name="password"
          register={register}
          rules={{ required: 'Password is required' }}
          error={errors.password}
          placeholder="Enter your password"
        />
        
        <div className="flex items-center justify-between mb-6">

          
          <Link to="/forgot-password" className="text-sm text-primary-600 hover:text-primary-700">
            Forgot Password?
          </Link>
        </div>
        
        <Button type="submit" variant="primary" loading={loading} className="w-full">
          Login
        </Button>
        
        <p className="text-center text-gray-600 mt-4">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary-600 hover:text-primary-700">
            Register here
          </Link>
        </p>
      </form>
    </div>
  )
}

export default Login