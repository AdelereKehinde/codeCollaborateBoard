"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import CodeEditor from "../components/CodeEditor";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { jwtDecode } from "jwt-decode";

export default function Home() {
  const [token, setToken] = useState(null);
  const [username, setUsername] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [authData, setAuthData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      try {
        const decoded = jwtDecode(savedToken);
        setToken(savedToken);
        setUsername(decoded.username);
        setIsAuthModalOpen(false);
      } catch (err) {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        setIsAuthModalOpen(true);
      }
    } else {
      setIsAuthModalOpen(true);
    }
  }, []);

  // Ensure navigation after token change
  useEffect(() => {
    if (token) {
      router.push("/"); // Force navigation to home screen
    }
  }, [token, router]);

  const handleAuth = async (e) => {
    e.preventDefault();
    const endpoint = isLoginMode ? "api/login" : "api/register";
    const url = process.env.NEXT_PUBLIC_API_URL + endpoint;
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(authData),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("username", data.username || authData.username);
        setToken(data.token);
        setUsername(data.username || authData.username);
        setIsAuthModalOpen(false);
        setAuthData({ username: "", password: "" });
        toast.success(
          `${isLoginMode ? "Logged in" : "Signed up"} successfully!`
        );
        setIsLoginMode(true);
        setError("");
      } else {
        toast.error(data.error || "Authentication failed");
        setError(data.err || "Authentication failed");
      }
    } catch (err) {
      toast.error("Server error during authentication");
      setError(err.message);
      console.error("Auth error");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setToken(null);
    setUsername("");
    setIsAuthModalOpen(true);
    toast.success("Logged out successfully");
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  if (!token) {
    return (
      <div
        className={`min-h-screen ${
          isDarkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
        } flex items-center justify-center`}
      >
        <ToastContainer
          position="top-right"
          autoClose={3000}
          theme={isDarkMode ? "dark" : "light"}
        />
        <div
          className={`${
            isDarkMode ? "bg-gray-800 text-white" : "bg-white text-black"
          } p-8 rounded-lg shadow-lg max-w-md w-full`}
        >
          <h1 className="text-2xl font-bold mb-4">AI Code Collab</h1>
          <h2 className="text-xl mb-4">{isLoginMode ? "Login" : "Register"}</h2>
          <p className="text-center font-semibold text-red-500 mb-3">{error}</p>
          <form onSubmit={handleAuth} className="space-y-4">
            <input
              type="text"
              placeholder="Username"
              value={authData.username}
              onChange={(e) =>
                setAuthData({ ...authData, username: e.target.value })
              }
              className={`w-full p-2 rounded ${
                isDarkMode ? "bg-gray-700 text-white" : "bg-gray-200 text-black"
              }`}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={authData.password}
              onChange={(e) =>
                setAuthData({ ...authData, password: e.target.value })
              }
              className={`w-full p-2 rounded ${
                isDarkMode ? "bg-gray-700 text-white" : "bg-gray-200 text-black"
              }`}
              required
            />
            <button
              type="submit"
              className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              {isLoginMode ? "Login" : "Register"}
            </button>
          </form>
          <button
            onClick={() => setIsLoginMode(!isLoginMode)}
            className={`w-full mt-4 px-4 py-2 rounded text-white ${
              isDarkMode
                ? "bg-gray-600 hover:bg-gray-500"
                : "bg-gray-400 hover:bg-gray-300 text-black"
            }`}
          >
            Switch to {isLoginMode ? "Register" : "Login"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${
        isDarkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
      }`}
    >
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme={isDarkMode ? "dark" : "light"}
      />
      <nav
        className={`${
          isDarkMode ? "bg-gray-800" : "bg-gray-200"
        } p-4 flex justify-between items-center`}
      >
        <h1 className="text-xl font-bold">AI Code Collab</h1>
        <div className="flex items-center gap-4">
          <span>Welcome, {username}!</span>
          <button
            onClick={toggleDarkMode}
            className={`px-4 py-2 rounded ${
              isDarkMode
                ? "bg-gray-600 hover:bg-gray-500 text-white"
                : "bg-gray-400 hover:bg-gray-300 text-black"
            }`}
          >
            Switch to {isDarkMode ? "Light" : "Dark"} Mode
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </nav>
      <CodeEditor
        token={token}
        username={username}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />
    </div>
  );
}
