import React from "react";
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      alert("Login failed");
    }
  };

  return (<div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-900 via-slate-800 to-black p-4">

    {/* Glass Card */}
    <div className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-10 w-full max-w-md">

    <h2 className="text-3xl font-bold text-gray-100 text-center mb-8">
     Welcome Back
    </h2>
      <form onSubmit={handleLogin} className="space-y-5">

        {/* Email */}
        <input
          type="email"
          placeholder="Email Address"
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 rounded-xl bg-white/30 text-white placeholder-white/70 border border-white/40 focus:outline-none focus:ring-2 focus:ring-white transition"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 rounded-xl bg-white/30 text-white placeholder-white/70 border border-white/40 focus:outline-none focus:ring-2 focus:ring-white transition"
        />

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-white text-indigo-600 font-semibold p-3 rounded-xl hover:scale-105 hover:shadow-lg transition duration-300"
        >
          Login
        </button>
      </form>

      {/* Register Link */}
      <p className="text-center text-white mt-6">
        Don’t have an account?{" "}
        <Link
          to="/register"
          className="font-semibold underline hover:text-gray-200"
        >
          Register
        </Link>
      </p>
    </div>
  </div>
);


    
}

export default Login;