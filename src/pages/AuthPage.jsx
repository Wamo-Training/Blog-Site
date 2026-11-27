import { useState } from "react";
import { useNavigate } from "react-router";
import useAuth from "../hooks/useAuth";

const AuthPage = () => {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const { signIn, signUp } = useAuth();

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/\S+@\S+\.\S+/.test(form.email)) throw new Error("Invalid email");
    if (form.password.length < 6) throw new Error("Password too short");
    if (mode === "signup" && !form.name.trim())
      throw new Error("Name is required");

    try {
      if (mode === "login")
        signIn({ email: form.email, password: form.password });
      else {
        signUp({
          name: form.name.trim(),
          email: form.email,
          password: form.password,
        });
      }
      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-[#f7f6f3] px-6">
      <div className="card max-w-md w-full">
        <div className="mb-8">
          <h2 className="font-serif text-3xl font-semibold tracking-tight mb-2">
            {mode === "login" ? "Sign in" : "Sign up"}
          </h2>
          <p className="text-[#787774] text-sm">
            {mode === "login"
              ? "Welcome back. Enter your email and password."
              : "Create an account with your name, email, and password."}
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          {mode === "signup" && (
            <div className="form-group">
              <label className="label">Name</label>
              <input
                type="text"
                placeholder="Full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field"
              />
            </div>
          )}
          <div className="form-group">
            <label className="label">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input-field"
            />
          </div>
          <div className="form-group">
            <label className="label">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="input-field"
            />
          </div>
          <button
            type="submit"
            className="btn-primary w-full text-xs font-medium uppercase tracking-wider py-3"
          >
            {mode === "login" ? "Sign in" : "Sign up"}
          </button>
        </form>
        <p className="mt-8 text-center text-[#787774] text-sm">
          {mode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            className="underline underline-offset-2 hover:text-[#111111] transition-colors"
          >
            {mode === "login" ? "Sign up" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
