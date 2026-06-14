import React from 'react'
import {useState,} from "react"
import toast from "react-hot-toast";
import {useNavigate} from "react-router";

import api from "../lib/axios.js";

const SignUpPage = () => {
    const [signupInfo, setSignupInfo] = useState(
        {
            username: "",
            email: "",
            password: ""
        }
    )
    const [signupInfoError, setSignupInfoError] = useState(
        {
            usernameError: false,
            emailError: false,
            passwordError: false
        }
    )

    const navigate = useNavigate();

    const handleChange = (e) => {
        const {id, value} = e.target;
        
        const tempSignupInfo = {...signupInfo};
        tempSignupInfo[id] = value;
        setSignupInfo(tempSignupInfo);
        console.log(tempSignupInfo);
    }   

    const handleSignup = async (e) => {
        e.preventDefault();
        const {username, email, password} = signupInfo;
        const flag = 0;
        if (!username.trim() || !email.trim() || !password.trim()) {
            toast.error("All fields are required");
            return;
        }
        try {
            const response = await api.post(
                "/auth/signup",
                {
                    username,
                    email,
                    password,
                    flag
                }
            );
            console.log(response);
            toast.success("Sign Up Successful");
            setTimeout(() => {
                navigate("/login");
            }, 1000);
        } catch (error) {
            console.log("Error in handleSignup", error, "check");
            if (error.response.status === 409) {
                toast.error("User already exists, Login Instead");
                return;
            }
            const errorResponse = error.response;
            const errorText = errorResponse.data.error.details[0].message;
            toast.error(errorText);
        }
    }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-white p-4">
      <div className="bg-[#141414] rounded-2xl shadow-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-6">Create Account</h2>

        <form className="space-y-5">
          {/* Username */}
          <div>
            <label htmlFor="username" className="block text-sm mb-1">
              Username
            </label>
            <input
              type="text"
              id="username"
              onChange={handleChange}
              placeholder="Your username"
              className={`w-full px-4 py-2 rounded-full bg-black border ${
                signupInfoError.usernameError ? "border-red-500" : "border-gray-700"
              } text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${
                signupInfoError.usernameError ? "focus:ring-red-500" : "focus:ring-green-500"
              }`}
              required
            />
            {signupInfoError.usernameError && (
              <>
                <pre className="text-sm text-red-500 mt-1 flex ml-4">Only <strong>'_', 'a-z', 'A-Z'</strong> are allowed.</pre>
                <pre className="text-sm text-red-500 mt-1 flex ml-4">Min. <strong>3</strong> and Max. <strong>100</strong> characters</pre>
              </>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="you@example.com"
              onChange={handleChange}
              className={`w-full px-4 py-2 rounded-full bg-black border ${
                signupInfoError.emailError ? "border-red-500" : "border-gray-700"
              } text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${
                signupInfoError.emailError ? "focus:ring-red-500" : "focus:ring-green-500"
              }`}
              required
            />
            {signupInfoError.emailError && (
              <pre className="text-sm text-red-500 mt-1 flex ml-4">Enter a valid Email</pre>
            )}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="••••••••"
              onChange={handleChange}
              className={`w-full px-4 py-2 rounded-full bg-black border ${
                signupInfoError.passwordError ? "border-red-500" : "border-gray-700"
              } text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${
                signupInfoError.passwordError ? "focus:ring-red-500" : "focus:ring-green-500"
              }`}
              required
            />
            {signupInfoError.passwordError && (
              <pre className="text-sm text-red-500 mt-1 flex ml-4">Min. <strong>6</strong> and Max. <strong>100</strong> characters</pre>
            )}
          </div>

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-green-500 text-black font-semibold px-6 py-2 rounded-full hover:bg-green-400 transition"
            >
              Sign Up
            </button>
          </div>
        </form>

        {/* Redirect link */}
        <p className="text-sm text-center text-gray-400 mt-6">
          Already have an account?{" "}
          <a href="/login" className="text-green-400 hover:underline">
            Log in
          </a>
        </p>
      </div>
    </div>

  )
}

export default SignUpPage
