import React from "react";
import { Link } from "react-router";
import { Cloud, GitBranch, LogIn } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

/**
 * Custom purple node-network emblem rendered inside the top badge of the Sign In card.
 */
function NodeNetworkIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
      <circle cx="12" cy="4.5" r="1.6" />
      <circle cx="18.5" cy="8.5" r="1.6" />
      <circle cx="18.5" cy="15.5" r="1.6" />
      <circle cx="12" cy="19.5" r="1.6" />
      <circle cx="5.5" cy="15.5" r="1.6" />
      <circle cx="5.5" cy="8.5" r="1.6" />
      <path d="M12 6.7v3.1M16.8 9.6l-2.7 1.4M16.8 14.4l-2.7-1.4M12 17.3v-3.1M7.2 14.4l2.7-1.4M7.2 9.6l2.7 1.4" />
    </svg>
  );
}

/**
 * Synthetix AI Sign In page component powered by react-hook-form.
 */
const Login = () => {
  let{
  onLoginSubmit,
  register,
  handleSubmit, 
  errors,
  isSubmitting,
  navigate
  }=useAuth()



  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0e0d12] px-4 py-10 text-[#f3f2f8] antialiased selection:bg-[#7b67c9]/30 selection:text-white">
      {/* Centered Dark Sign In Card */}
      <main className="w-full max-w-[400px] rounded-2xl border border-[#252330] bg-[#17161e] px-7 py-8 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:px-8">
        {/* Top Badge, Title & Subtitle */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#8a75e0]/35 bg-[#7a64d1]/20 text-[#b6a6f7] shadow-inner">
            <NodeNetworkIcon className="h-5 w-5" />
          </div>

          <h1 className="text-[22px] font-sans tracking-[-0.02em] text-white">
            TeamNast
          </h1>
          <p className="mt-1 text-[13px] text-[#8d8b9c]">
            Sign In to your workspace
          </p>
        </div>

        {/* Provider Buttons: GOOGLE & GITHUB */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            
            className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#272533] bg-[#1d1c26] px-3 text-[11px] font-medium tracking-[0.06em] text-[#e4e2ee] uppercase transition-colors hover:border-[#383548] hover:bg-[#23222e] focus:border-[#8a75e0] focus:outline-none"
          >
            <Cloud className="h-3.5 w-3.5 text-[#a29fb3]" aria-hidden="true" />
            <span>GOOGLE</span>
          </button>

          <button
            type="button"
            
            className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#272533] bg-[#1d1c26] px-3 text-[11px] font-medium tracking-[0.06em] text-[#e4e2ee] uppercase transition-colors hover:border-[#383548] hover:bg-[#23222e] focus:border-[#8a75e0] focus:outline-none"
          >
            <GitBranch className="h-3.5 w-3.5 text-[#a29fb3]" aria-hidden="true" />
            <span>GITHUB</span>
          </button>
        </div>

        {/* Divider */}
        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#252330]" />
          <span className="text-[11px] text-[#767485]">or continue with email</span>
          <div className="h-px flex-1 bg-[#252330]" />
        </div>

        {/* Email & Password Form */}
        <form onSubmit={handleSubmit(onLoginSubmit)} noValidate className="space-y-4">
          {/* EMAIL ADDRESS */}
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-[10px] font-semibold tracking-[0.12em] text-[#9b98ab] uppercase"
            >
              EMAIL ADDRESS
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              aria-invalid={Boolean(errors.email)}
              {...register("email", {
                required: "Email address is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email address",
                },
              })}
              className={`h-10.5 w-full rounded-lg border bg-[#121118] px-3.5 text-[13px] text-[#f3f2f8] placeholder-[#575566] transition-colors focus:border-[#8a75e0] focus:outline-none ${
                errors.email ? "border-red-400/70" : "border-[#262432]"
              }`}
            />
            {errors.email && (
              <p role="alert" className="mt-1 text-[11.5px] text-red-400">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-[10px] font-semibold tracking-[0.12em] text-[#9b98ab] uppercase"
              >
                PASSWORD
              </label>
              <a
                href="#forgot-password"
                onClick={(e) => {
                  e.preventDefault();
                  console.log("[SignIn Action]: Forgot password clicked");
                }}
                className="text-[11px] text-[#8e8b9e] transition-colors hover:text-[#c7b9ff]"
              >
                Forgot password?
              </a>
            </div>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              aria-invalid={Boolean(errors.password)}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              className={`h-10.5 w-full rounded-lg border bg-[#121118] px-3.5 text-[13px] text-[#f3f2f8] placeholder-[#575566] transition-colors focus:border-[#8a75e0] focus:outline-none ${
                errors.password ? "border-red-400/70" : "border-[#262432]"
              }`}
            />
            {errors.password && (
              <p role="alert" className="mt-1 text-[11.5px] text-red-400">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Stay signed in checkbox */}
          <div className="pt-0.5">
            <label className="inline-flex cursor-pointer items-center gap-2 text-[12px] text-[#b4b2c2] select-none">
              <input
                type="checkbox"
                {...register("staySignedIn")}
                className="h-3.5 w-3.5 cursor-pointer rounded-full border border-[#3a374b] bg-[#1b1a23] accent-[#7d67d1] focus:ring-2 focus:ring-[#8a75e0]/40 focus:outline-none"
              />
              <span>Stay signed in</span>
            </label>
          </div>

          {/* Sign In Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 flex h-10.5 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#6c56be] via-[#7c66ce] to-[#8f79e0] text-[13px] font-semibold text-white shadow-[0_8px_22px_rgba(116,95,204,0.3)] transition-all hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{isSubmitting ? "Signing In..." : "Sign In"}</span>
            <LogIn className="h-4 w-4 text-white/90" aria-hidden="true" />
          </button>
        </form>

        {/* Card Footer Link */}
        <p className="mt-6 text-center text-[11.5px] text-[#7c7a8c]">
          Don&apos;t have an account?{" "}
          <span
            
            onClick={() =>navigate("/register")}
            className="font-semibold text-[#e6e4f2] transition-colors hover:text-[#b6a6f7]"
          >
            Sign Up
          </span>
        </p>
      </main>

      {/* Subtle Copyright Footer Below Card */}
      <footer className="mt-5 text-center text-[10.5px] text-[#4c4a59]">
        © 2026 TeanNast. Enterprise Intelligence Platform.
      </footer>
    </div>
  );
};

export default Login;