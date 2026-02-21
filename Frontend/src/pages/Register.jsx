import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
        setError("All fields are required");
        return;
    }
    if (password.length < 6) {
        setError("Password must be at least 6 characters");
        return;
    }
    setError("");

    try {
      await axios.post(
        "http://localhost:5000/api/auth/register",
        { name, email, password }
      );

      alert("Registration successful");
      navigate("/");
    } catch (err) {
      alert("Registration failed");
    }
  };


return (
  
  <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-600 via-purple-600 to-pink-500 p-4">

    {/* Glass Card */}
    <div className="backdrop-blur-xl bg-white/20 border border-white/30 shadow-2xl rounded-3xl p-10 w-full max-w-md">

      <h2 className="text-3xl font-bold text-white text-center mb-8">
        Create Your Account
      </h2>
      {error &&(
         <p className="text-red-300 text-sm mb-4 text-center">
         {error}
         </p>
      )
        
      }

      <form onSubmit={handleRegister} className="space-y-5">

        {/* Name */}
        <input
          type="text"
          placeholder="Full Name"
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 rounded-xl bg-white/30 text-white placeholder-white/70 border border-white/40 focus:outline-none focus:ring-2 focus:ring-white transition"
        />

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
          Register
        </button>
      </form>

      {/* Login Link */}
      <p className="text-center text-white mt-6">
        Already have an account?{" "}
        <Link
          to="/"
          className="font-semibold underline hover:text-gray-200"
        >
          Login
        </Link>
      </p>
    </div>
  </div>
);


}

export default Register;