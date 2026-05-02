import React from 'react';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      {/* Container for the whole layout */}
      <div className="max-w-md w-full text-center mb-8">
        <h1 className="text-blue-600 text-5xl font-bold mb-2">facebook</h1>
        <p className="text-xl md:text-2xl text-gray-800 leading-tight">
          Connect with friends and the world around you on Facebook.
        </p>
      </div>

      {/* Login Card */}
      <div className="bg-white p-4 rounded-lg shadow-xl w-full max-w-[400px]">
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Email or phone number"
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button 
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-3 rounded-md text-xl hover:bg-blue-700 transition duration-200"
          >
            Log In
          </button>
          
          <a href="#" className="text-blue-500 text-sm hover:underline text-center">
            Forgot Password?
          </a>

          <hr className="my-2" />

          <div className="flex justify-center">
            <button 
              type="button"
              className="bg-green-500 text-white font-bold py-3 px-4 rounded-md hover:bg-green-600 transition duration-200"
            >
              Create new account
            </button>
          </div>
        </form>
      </div>

      {/* Footer Text */}
      <p className="mt-6 text-sm">
        <span className="font-bold cursor-pointer hover:underline">Create a Page</span> for a celebrity, brand or business.
      </p>
    </div>
  );
}