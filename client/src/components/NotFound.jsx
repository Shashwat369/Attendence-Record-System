import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="text-center max-w-lg">

        {/* Error Code */}
        <h1 className="text-9xl font-extrabold text-blue-700">
          404
        </h1>

        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-800 mt-4">
          Oops! Page Not Found
        </h2>

        {/* Description */}
        <p className="text-gray-500 text-lg mt-4 leading-relaxed">
          The page you're looking for might have been removed,
          had its name changed, or is temporarily unavailable.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">

          <Link
            to="/"
            className="bg-blue-700 text-white px-6 py-3 rounded-lg
            font-medium hover:bg-blue-800 transition duration-300"
          >
            Go to Home
          </Link>

          <button
            onClick={() => navigate(-1)}
            className="border border-gray-300 text-gray-700 px-6 py-3
            rounded-lg font-medium hover:bg-gray-100 transition duration-300"
          >
            Go Back
          </button>

        </div>

        <p className="text-sm text-gray-400 mt-10">
          Error Code: 404 | Page Not Found
        </p>

      </div>
    </div>
  )
}

export default NotFound