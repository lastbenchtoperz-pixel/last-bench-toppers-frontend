import { useState } from "react";
import { loginUser } from "../services/authService";

function Login() {
  // 1. Component State
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  // 2. Input Change Handler
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 3. Form Submission Handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Send login credentials to backend
      const res = await loginUser(formData);

      // Save user session details to localStorage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("name", res.data.name);
      localStorage.setItem("role", res.data.role);
      console.log("LOGIN ROLE:", res.data.role);

      alert("Login Successful");

      // Executing the exact Find & Replace logic requested:
      if (res.data.role === "admin") {
        window.location.href = "/admin";
      } else {
        window.location.href = "/dashboard";
      }

    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.message || 
        "Login Failed"
      );
    }
  };

  // 4. UI Layout View
  return (
    <div className="min-h-screen bg-slate-950 flex justify-center items-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-slate-900 p-10 rounded-2xl w-full max-w-md shadow-xl border border-slate-800"
      >
        <h1 className="text-white text-3xl font-bold mb-6 text-center">
          Login
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-3 rounded-lg mb-4 bg-slate-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full p-3 rounded-lg mb-6 bg-slate-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 p-3 rounded-lg text-white font-semibold hover:bg-blue-700 transition cursor-pointer"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;