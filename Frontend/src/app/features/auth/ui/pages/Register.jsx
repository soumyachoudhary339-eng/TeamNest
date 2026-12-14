import { useState } from "react";
import { User, Mail, Lock, Eye, EyeOff, Sparkles, Network } from "lucide-react";
import { Link } from "react-router";
import { useAuth } from "../../hooks/useAuth";


const Register = () => {
  const [showPassword, setShowPassword] = useState(false);

  const {
    onRegisterSubmit,
    register,
    handleSubmit,
    errors,
    isSubmitting,
    navigate,
  } = useAuth();

  const handleProviderClick = (provider) => {
    console.log(`[Register Provider - ${provider}]`);
  };

  return (
    <div className="flex min-h-screen bg-[#0d0c12] text-zinc-100 antialiased">
      {/* Left: brand panel */}
      <aside className="relative hidden w-[40%] min-w-[360px] overflow-hidden lg:block">
        <img
          src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80"
          alt="Abstract AI neural network visualization"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c12] via-[#0d0c12]/65 to-[#0d0c12]/40" />

        <div className="relative flex h-full flex-col justify-between p-6">
          <span className="text-[15px] font-sans tracking-tight">TeamNast</span>

          <div className="pb-4">
            <div className="mb-4 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Next-gen intelligence
            </div>
            <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
              Accelerate your team&apos;s intelligence.
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
              Connect your enterprise data to our specialized AI models and unlock unparalleled strategic insights in
              seconds.
            </p>

            <div className="mt-10 flex gap-8">
              <div>
                <p className="text-lg font-semibold text-zinc-200">99.9%</p>
                <p className="text-[10px] text-zinc-500">Uptime SLA</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-zinc-200">ISO</p>
                <p className="text-[10px] text-zinc-500">27001 Certified</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Right: form */}
      <main className="flex flex-1 flex-col">
        <span className="p-6 text-[15px] font-semibold tracking-tight lg:hidden">Synthetix AI</span>

        <div className="flex flex-1 items-center justify-center px-6 py-10">
          <div className="w-full max-w-[360px]">
            <h1 className="text-[26px] font-semibold tracking-tight">Create your account</h1>
            <p className="mt-2 text-xs text-zinc-400">Experience the future of collaborative data intelligence.</p>

            <form onSubmit={handleSubmit(onRegisterSubmit)} noValidate className="mt-8 space-y-5">
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="mb-2 block text-[11px] font-medium text-zinc-300">
                  Full Name
                </label>
                <div
                  className={`flex items-center gap-3 rounded-lg border bg-white/[0.04] px-4 transition-colors focus-within:border-violet-400/70 focus-within:ring-2 focus-within:ring-violet-400/20 ${
                    errors.fullName ? "border-red-400/70" : "border-white/[0.06]"
                  }`}
                >
                  <User className="h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    aria-invalid={!!errors.fullName}
                    className="h-11 w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-600 outline-none"
                    {...register("fullName", {
                      required: "Enter your full name",
                      minLength: { value: 2, message: "Name must be at least 2 characters" },
                    })}
                  />
                </div>
                {errors.fullName && (
                  <p role="alert" className="mt-1.5 text-xs text-red-400">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label htmlFor="email" className="mb-2 block text-[11px] font-medium text-zinc-300">
                  Email Address
                </label>
                <div
                  className={`flex items-center gap-3 rounded-lg border bg-white/[0.04] px-4 transition-colors focus-within:border-violet-400/70 focus-within:ring-2 focus-within:ring-violet-400/20 ${
                    errors.email ? "border-red-400/70" : "border-white/[0.06]"
                  }`}
                >
                  <Mail className="h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
                  <input
                    id="email"
                    type="email"
                    placeholder="name@company.com"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    className="h-11 w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-600 outline-none"
                    {...register("email", {
                      required: "Enter your email address",
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
                    })}
                  />
                </div>
                {errors.email && (
                  <p role="alert" className="mt-1.5 text-xs text-red-400">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="mb-2 block text-[11px] font-medium text-zinc-300">
                  Password
                </label>
                <div
                  className={`flex items-center gap-3 rounded-lg border bg-white/[0.04] px-4 transition-colors focus-within:border-violet-400/70 focus-within:ring-2 focus-within:ring-violet-400/20 ${
                    errors.password ? "border-red-400/70" : "border-white/[0.06]"
                  }`}
                >
                  <Lock className="h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    autoComplete="new-password"
                    aria-invalid={!!errors.password}
                    className="h-11 w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-600 outline-none"
                    {...register("password", {
                      required: "Create a password",
                      minLength: { value: 8, message: "Password must be at least 8 characters" },
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="text-zinc-500 transition-colors hover:text-zinc-300 focus:outline-none focus-visible:text-violet-300"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p role="alert" className="mt-1.5 text-xs text-red-400">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Terms */}
              <div>
                <label className="flex cursor-pointer items-start gap-3 text-[11px] text-zinc-300">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer appearance-none rounded border border-white/20 bg-white/[0.04] transition-colors checked:border-violet-400 checked:bg-violet-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/40"
                    {...register("terms", { required: "Accept the terms to continue" })}
                  />
                  <span>
                    I agree to the{" "}
                    <Link to="/terms" className="underline-offset-2 hover:underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link to="/privacy" className="underline-offset-2 hover:underline">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
                {errors.terms && (
                  <p role="alert" className="mt-1.5 text-xs text-red-400">
                    {errors.terms.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="h-11 w-full rounded-lg bg-gradient-to-r from-[#6f58b8] to-[#c9b8fb] text-sm font-semibold text-[#1b1233] shadow-lg shadow-violet-900/20 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c12] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Creating account…" : "Create Account"}
              </button>
            </form>

            <div className="my-7 flex items-center gap-3 text-[9px] uppercase tracking-[0.18em] text-zinc-600">
              <span className="h-px flex-1 bg-white/5" />
              Or continue with
              <span className="h-px flex-1 bg-white/5" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleProviderClick("Google")}
                className="flex h-11 items-center justify-center gap-2 rounded-lg border border-white/10 bg-transparent text-sm text-zinc-200 transition-colors hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/40"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.8-5.5 3.8-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.2 14.6 2.3 12 2.3 6.9 2.3 2.8 6.4 2.8 11.5S6.9 20.7 12 20.7c5.3 0 8.8-3.7 8.8-9 0-.6-.1-1.1-.2-1.5H12z"
                  />
                </svg>
                Google
              </button>
              <button
                type="button"
                onClick={() => handleProviderClick("SSO")}
                className="flex h-11 items-center justify-center gap-2 rounded-lg border border-white/10 bg-transparent text-sm text-zinc-200 transition-colors hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/40"
              >
                <Network className="h-4 w-4" aria-hidden="true" />
                SSO
              </button>
            </div>

            <p className="mt-9 text-center text-xs text-zinc-300">
              Already have an account?{" "}
              <span onClick={() => navigate("/")} className="cursor-pointer font-semibold text-white hover:underline">
                Log In
              </span>
            </p>
          </div>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-4 px-6 pb-6 text-[10px] text-zinc-600">
          <span className="font-semibold text-zinc-500 lg:invisible">TeanNast</span>
          <nav className="flex gap-6">
            <Link to="/privacy" className="hover:text-zinc-400">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-zinc-400">
              Terms of Service
            </Link>
            <Link to="/security" className="hover:text-zinc-400">
              Security
            </Link>
          </nav>
        </footer>
      </main>
    </div>
  );
};

export default Register;