import React, { useState } from "react";
import logo from "../../assets/Attendify_Logo1.png";
import {Link} from "react-router-dom";

const inputClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-slate-900 placeholder-slate-400 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/30";

const Eye = ({ open }) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {open ? (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ) : (
      <>
        <path d="M3 10c2.5 3.5 5.5 5 9 5s6.5-1.5 9-5" />
        <path d="M5 13l-2 2.5M9 15l-1 3M15 15l1 3M19 13l2 2.5" />
      </>
    )}
  </svg>
);

const SidePanel = () => (
  <div className="hidden flex-col justify-between gap-5 bg-gradient-to-br from-teal-50 to-sky-100 p-8 md:flex">
    <img src={logo} alt="Attendify, attendance record system" className="w-56" />

    <div>
      <h2 className="text-3xl font-bold leading-tight text-[#1b365d]">
        Show up, look up, you're marked.
      </h2>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        Record your attendance with a quick camera scan and check your history whenever you need it.
      </p>
    </div>

    <svg viewBox="0 0 320 220" className="mx-auto w-full max-w-xs" role="img" aria-label="Camera scanning a student and marking attendance" preserveAspectRatio="xMidYMid meet">
      <rect x="20" y="10" width="280" height="200" rx="24" fill="#1b365d" />
      <path d="M95 55V40h20M205 40h20v15M225 150v15h-20M115 165H95v-15" fill="none" stroke="#2dd4bf" strokeWidth="5" strokeLinecap="round" />
      <circle cx="160" cy="88" r="30" fill="#fcd9b6" />
      <path d="M130 84c2-40 58-40 60 0-20-4-38-10-46-20-2 10-6 16-14 20z" fill="#0f172a" />
      <path d="M110 165c4-55 96-55 100 0z" fill="#14a38b" />
      <path d="M100 105h120" stroke="#5eead4" strokeWidth="3" strokeDasharray="6 6" />
      <rect x="62" y="174" width="196" height="28" rx="14" fill="#ffffff" />
      <circle cx="80" cy="188" r="9" fill="#14a38b" />
      <path d="M76 188l3 3 6-6" fill="none" stroke="#ffffff" strokeWidth="2.5" />
      <text x="168" y="193" textAnchor="middle" fontSize="13" fontWeight="600" fill="#1b365d">Present, 9:02 AM</text>
    </svg>

    <p className="text-xs text-slate-500">© {new Date().getFullYear()} Attendify. All rights reserved.</p>
  </div>
);

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Send this object to your backend later (never log the password)
    const user = { name: name.trim(), email: email.trim(), password, rememberMe };
    console.log({ name: user.name, email: user.email, rememberMe });

    setSuccess("Details look good. Connect the backend to create the account.");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2">
        <SidePanel />
        <div className="flex flex-col justify-center py-4">
        <div className="px-8 pt-6">
          <h1 className="text-2xl font-semibold text-slate-900">Create your account</h1>
          <p className="mt-1 text-sm text-slate-600">
            Record and keep track of your attendance.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 px-8 py-6">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">
              Full name
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@college.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-slate-700">
              Password
            </label>
            <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${inputClass} pr-11`}
            />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 hover:text-[#1b365d]"
              >
                <Eye open={showPassword} />
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="confirmPassword" className="mb-1 block text-sm font-medium text-slate-700">
              Confirm password
            </label>
            <div className="relative">
            <input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Type it again"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`${inputClass} pr-11`}
            />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 hover:text-[#1b365d]"
              >
                <Eye open={showPassword} />
              </button>
            </div>
          </div>

          <div className="flex items-center text-sm text-slate-600">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 accent-teal-700"
              />
              Remember me
            </label>
          </div>

          {error && (
            <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}
          {success && (
            <p role="status" className="rounded-md bg-green-50 px-3 py-2 text-sm text-green-800">
              {success}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-md bg-[#1b365d] py-2.5 font-medium text-white hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"
          >
            Create account
          </button>

          <p className="text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-[#1b365d] hover:underline hover:text-teal-700">
              Log in
            </Link>
          </p>
        </form>
        </div>
      </div>
    </div>
  );
};

export default Register;