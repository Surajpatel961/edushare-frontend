import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.email.includes("@") ||
      !formData.email.includes(".") ||
      formData.password.length < 6
    ) {
      setError("Please enter a valid email and password (minimum 6 characters).");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/api/auth/login", formData);
      const receivedToken = response.data.token;
      const approvalStatus = response.data.approvalStatus || "pending";

      // 1. Decode token FIRST
      const decodedToken = jwtDecode(receivedToken);

      // 2. Persist token, approvalStatus, and user
      localStorage.setItem("token", receivedToken);
      localStorage.setItem("approvalStatus", approvalStatus);
      localStorage.setItem(
        "user",
        JSON.stringify({
          approvalStatus,
          role: decodedToken.role,
        })
      );

      // 3. Navigate based on role & approval
      if (decodedToken.role === "admin") {
        navigate("/admin/dashboard");
      } else if (decodedToken.role === "faculty") {
        if (approvalStatus === "approved") {
          navigate("/faculty/dashboard");
        } else {
          navigate("/faculty/pending");
        }
      } else if (decodedToken.role === "student") {
        navigate("/student/dashboard");
      } else {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("approvalStatus");
        setError("Your account role is not recognized.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Please check your credentials and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-slate-100/70 px-4 py-6 sm:py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl shadow-slate-200/60 lg:grid-cols-12">
        
        {/* Left Brand Showcase Section (5 columns on desktop) */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 p-10 text-white lg:col-span-5 lg:flex">
          {/* Ambient blurred backdrop circles */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-blue-400/20 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-indigo-500/30 blur-3xl" />

          {/* Top Logo & Status Pill */}
          <div className="relative z-10 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5 text-2xl font-black tracking-tight">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/30 bg-white/20 backdrop-blur-md">
                🎓
              </span>
              <span>
                Edu<span className="text-blue-200">Share</span>
              </span>
            </Link>
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-blue-100 backdrop-blur-sm">
              Academic Hub
            </span>
          </div>

          {/* Central Showcase & Social Proof */}
          <div className="relative z-10 my-8 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/30 px-3 py-1 text-xs font-medium text-blue-100">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Spring Semester 2026 Active
            </div>

            <h1 className="text-3xl font-extrabold leading-snug tracking-tight text-white xl:text-4xl">
              Collaborate & excel in every semester.
            </h1>

            <p className="max-w-sm text-sm leading-relaxed text-blue-100">
              Access peer notes, faculty syllabus archives, and verified past papers in one unified academic workspace.
            </p>

            {/* Social Proof Card */}
            <div className="rounded-2xl border border-white/20 bg-white/10 p-4 shadow-lg backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-blue-700 bg-amber-400 text-xs font-bold text-slate-900">
                    SG
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-blue-700 bg-emerald-400 text-xs font-bold text-slate-900">
                    AP
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-blue-700 bg-purple-400 text-xs font-bold text-slate-900">
                    RK
                  </div>
                </div>
                <div>
                  <div className="flex items-center text-xs text-amber-300">
                    ★★★★★ <span className="ml-1.5 font-bold text-white">4.9/5</span>
                  </div>
                  <p className="text-xs text-blue-100">Trusted by 14,000+ students & educators</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Academic Micro-stats */}
          <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-6 text-xs text-blue-200">
            <div>
              <p className="text-base font-bold text-white">45,000+</p>
              <p>Uploaded Notes</p>
            </div>
            <div>
              <p className="text-base font-bold text-white">120+</p>
              <p>Verified Faculty</p>
            </div>
            <div>
              <p className="text-base font-bold text-white">99.9%</p>
              <p>Uptime</p>
            </div>
          </div>
        </div>

        {/* Right Form Section (7 columns on desktop) */}
        <div className="flex flex-col justify-center p-5 sm:p-10 md:p-12 lg:col-span-7">
          <div className="mx-auto w-full max-w-md">
            
            {/* Mobile Header Branding */}
            <div className="mb-6 flex items-center justify-between lg:hidden">
              <Link to="/" className="text-2xl font-black text-blue-600">
                Edu<span className="text-slate-800">Share</span>
              </Link>
              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-600">
                Sign In
              </span>
            </div>

            {/* Title & Context */}
            <div className="mb-6">
              <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-600">
                Secure Authentication
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Welcome back
              </h2>
              <p className="mt-1.5 text-sm text-slate-500">
                Sign in with your registered college or institutional email.
              </p>
            </div>

            {/* Role indicators badge */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50 p-3 text-xs text-slate-600">
              <span className="font-medium text-slate-700">Supported Roles:</span>
              <div className="flex flex-wrap gap-1.5">
                <span className="rounded-md bg-blue-100 px-2 py-0.5 font-semibold text-blue-700">
                  Student
                </span>
                <span className="rounded-md bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-700">
                  Faculty
                </span>
                <span className="rounded-md bg-purple-100 px-2 py-0.5 font-semibold text-purple-700">
                  Admin
                </span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Email Field with Icon */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                >
                  Email address
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206"
                      />
                    </svg>
                  </div>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="student@university.edu"
                    autoComplete="email"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              {/* Password Field with Toggle Button */}
              <div>
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="password"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                  >
                    Password
                  </label>
                  <a
                    href="#forgot"
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••••••"
                    autoComplete="current-password"
                    minLength={6}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-11 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                  {/* Eye Toggle */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 transition hover:text-slate-600 focus:outline-none"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"
                        />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Error Message Alert */}
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-700"
                >
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              {/* Remember device checkbox */}
              <div className="flex items-center justify-between pt-1 text-xs text-slate-600">
                <label className="flex cursor-pointer select-none items-center gap-2">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>Keep me signed in on this device</span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700 active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <svg className="h-4 w-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to Dashboard</span>
                    <svg
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </>
                )}
              </button>
            </form>

            {/* Footer Registration Link */}
            <div className="mt-8 border-t border-slate-100 pt-6 text-center">
              <p className="text-xs text-slate-500">
                Don't have an EduShare account?{" "}
                <Link
                  to="/register"
                  className="font-bold text-blue-600 hover:text-blue-700 hover:underline"
                >
                  Create an account
                </Link>
              </p>
            </div>

            <p className="mt-4 text-center text-[11px] leading-relaxed text-slate-400">
              By signing in, you agree to EduShare's academic integrity policies and terms of resource sharing.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}

export default Login;
