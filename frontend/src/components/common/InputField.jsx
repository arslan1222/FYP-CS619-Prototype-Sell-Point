import React from 'react'

const InputField = ({ 
  label, 
  type = 'text', 
  name, 
  register, 
  error, 
  placeholder,
  ...props 
}) => {
  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <input
        type={type}
        id={name}
        {...register(name)}
        placeholder={placeholder}
        className={`input-field ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
        {...props}
      />
      {error && <p className="error-text">{error.message}</p>}
    </div>
  )
}

export default InputField