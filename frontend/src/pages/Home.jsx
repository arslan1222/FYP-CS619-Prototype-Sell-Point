import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import lockIcon from "../assets/lock-key.png";
import resetIcon from "../assets/reset-password.png";
import userIcon from "../assets/user-profile.png";

const Home = () => {
  const { user } = useAuth()

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-primary-600 mb-4">
          Welcome to SellPoints
        </h1>
        <p className="text-xl text-gray-600">
          A complete authentication system with ASP.NET Core and React
        </p>
      </div>

      {!user ? (
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">New User?</h2>
            <p className="text-gray-600 mb-6">
              Create an account to get started.
            </p>
            <Link to="/register">
              <button className="btn-primary w-full">Register Now</button>
            </Link>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Existing User?</h2>
            <p className="text-gray-600 mb-6">
              Login to access your dashboard and profile.
            </p>
            <Link to="/login">
              <button className="btn-primary w-full">Login Here</button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            Welcome back, {user.fullName}!
          </h2>
          <p className="text-gray-600 mb-6">
            You are successfully logged in. Visit your dashboard to get started.
          </p>
          <Link to="/dashboard">
            <button className="btn-primary">Go to Dashboard</button>
          </Link>
        </div>
      )}

      <div className="mt-16">
        <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          Features
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
  
  <div className="bg-white p-6 rounded-lg shadow-md text-center">
    <img 
      src={lockIcon} 
      alt="Secure Authentication"
      className="w-14 h-14 mx-auto mb-4"
    />
    <h4 className="text-lg font-bold mb-2">Secure Authentication</h4>
    <p className="text-gray-600">
      Password hashing and secure login system
    </p>
  </div>

  <div className="bg-white p-6 rounded-lg shadow-md text-center">
    <img 
      src={resetIcon} 
      alt="Password Reset"
      className="w-14 h-14 mx-auto mb-4"
    />
    <h4 className="text-lg font-bold mb-2">Password Reset</h4>
    <p className="text-gray-600">
      Forgot password functionality with email
    </p>
  </div>

  <div className="bg-white p-6 rounded-lg shadow-md text-center">
    <img 
      src={userIcon} 
      alt="User Profile"
      className="w-14 h-14 mx-auto mb-4"
    />
    <h4 className="text-lg font-bold mb-2">User Profile</h4>
    <p className="text-gray-600">
      View and manage your profile information
    </p>
  </div>

</div>
      </div>
    </div>
  )
}

export default Home