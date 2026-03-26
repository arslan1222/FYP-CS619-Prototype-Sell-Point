import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { authService } from '../../services/authService'
import InputField from '../common/InputField'
import Button from '../common/Button'
import Alert from '../common/Alert'

const Register = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  const password = watch('password')

  const onSubmit = async (data) => {
    try {
      setLoading(true)
      setError('')
      await authService.register(data)
      setSuccess('Registration successful! Redirecting to login...')
      setTimeout(() => {
        navigate('/login')
      }, 2000)
    } catch (err) {
      setError(err.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Create Account</h2>
      
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} />}
      
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField
            label="First Name"
            name="firstName"
            register={register}
            rules={{ required: 'First name is required' }}
            error={errors.firstName}
            placeholder="Enter first name"
          />
          
          <InputField
            label="Last Name"
            name="lastName"
            register={register}
            rules={{ required: 'Last name is required' }}
            error={errors.lastName}
            placeholder="Enter last name"
          />
        </div>
        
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
            },
            validate: async (value) => {
              const result = await authService.checkEmail(value)
              return !result.exists || 'Email already exists'
            }
          }}
          error={errors.email}
          placeholder="Enter your email"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField
            label="Password"
            type="password"
            name="password"
            register={register}
            rules={{ 
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters'
              }
            }}
            error={errors.password}
            placeholder="Enter password"
          />
          
          <InputField
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            register={register}
            rules={{ 
              required: 'Please confirm your password',
              validate: value => value === password || 'Passwords do not match'
            }}
            error={errors.confirmPassword}
            placeholder="Confirm password"
          />
        </div>
        
        <InputField
          label="Phone Number"
          type="tel"
          name="phoneNumber"
          register={register}
          placeholder="Enter phone number (optional)"
        />
        
        <InputField
          label="Date of Birth"
          type="date"
          name="dateOfBirth"
          register={register}
        />
        
        <InputField
          label="Address"
          name="address"
          register={register}
          placeholder="Enter address (optional)"
        />
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <InputField
            label="City"
            name="city"
            register={register}
            placeholder="City"
          />
          
          <InputField
            label="State"
            name="state"
            register={register}
            placeholder="State"
          />
          
          <InputField
            label="Country"
            name="country"
            register={register}
            placeholder="Country"
          />
          
          <InputField
            label="Postal Code"
            name="postalCode"
            register={register}
            placeholder="Postal code"
          />
        </div>
        
        <Button type="submit" variant="primary" loading={loading} className="w-full mt-6">
          Register
        </Button>
        
        <p className="text-center text-gray-600 mt-4">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-600 hover:text-primary-700">
            Login here
          </Link>
        </p>
      </form>
    </div>
  )
}

export default Register