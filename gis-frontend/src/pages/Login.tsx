import { FormEvent, useState } from 'react'
import { useAuth } from '../auth/AuthProvider'
import { Mail, Lock, Eye, EyeOff, School, LogIn } from 'lucide-react'

export default function Login() {
  const { login } = useAuth()
  const [email, setEmail] = useState('admin@example.com')
  const [password, setPassword] = useState('password')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  const validate = () => {
    const e: typeof errors = {}
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email'
    if (!password || password.length < 4) e.password = 'Password must be at least 4 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true)
    setTimeout(() => {
      if (remember) localStorage.setItem('remember_email', email)
      login('dev-token', 'ADMIN')
      setLoading(false)
    }, 600)
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Colorful background using default Tailwind palette */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-700 via-indigo-500 to-sky-500" />
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan-200/40 blur-3xl" />
        <div className="absolute inset-0 [background:radial-gradient(#ffffff33_1px,transparent_1px)] [background-size:20px_20px] opacity-20" />
      </div>

      <div className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 md:grid-cols-2">
        {/* Hero */}
        <section className="hidden md:flex flex-col justify-between p-10 text-white">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 backdrop-blur">
              <School className="h-6 w-6" />
            </div>
            <div className="text-2xl font-semibold">Greenidge International School</div>
          </div>

          <div className="mt-16">
            <h1 className="text-4xl font-semibold leading-tight">
              Welcome to <span className="text-white/90">Greenidge SMS</span>
            </h1>
            <p className="mt-4 max-w-md text-white/80">
              Manage students, attendance, gradebooks, fees, and reports — all in one modern dashboard.
            </p>
            <ul className="mt-8 space-y-3 text-white/90">
              <li className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-white/80" /> Secure access for staff & guardians
              </li>
              <li className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-white/80" /> Streamlined basic-school workflows
              </li>
            </ul>
          </div>

          <div className="text-xs text-white/70">© {new Date().getFullYear()} Greenidge International School</div>
        </section>

        {/* Auth card */}
        <section className="flex items-center justify-center p-6 md:p-10">
          <form
            onSubmit={onSubmit}
            className="w-full max-w-md rounded-3xl border border-white/20 bg-white/80 p-6 shadow-xl backdrop-blur md:p-8"
          >
            <div className="mb-6">
              <div className="flex items-center gap-2 text-indigo-800">
                <LogIn className="h-5 w-5" />
                <span className="text-sm font-medium">Sign in</span>
              </div>
              <h2 className="mt-2 text-2xl font-semibold text-slate-800">Welcome back</h2>
              <p className="text-sm text-slate-500">Use your staff credentials to continue.</p>
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="label mb-1 block text-slate-600">Email</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  className={`input pl-10 ${errors.email ? 'border-red-300 ring-2 ring-red-200' : ''}`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="you@greenwich.edu"
                  aria-invalid={!!errors.email}
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="label mb-1 block text-slate-600">Password</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  className={`input pl-10 pr-10 ${errors.password ? 'border-red-300 ring-2 ring-red-200' : ''}`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  aria-invalid={!!errors.password}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 hover:bg-slate-100"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
            </div>

            <div className="mb-6 flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-400"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Remember me
              </label>
              <button type="button" className="text-sm text-indigo-50/90 hover:underline">
                Forgot password?
              </button>
            </div>

            <button className="w-full rounded-xl bg-indigo-600 px-4 py-2 text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60" disabled={loading}>
              {loading ? 'Signing in…' : 'Continue'}
            </button>

            <div className="mt-6 text-center text-xs text-slate-500">
              By continuing, you agree to the school’s{' '}
              <a className="text-indigo-800 hover:underline" href="#">Terms</a> and{' '}
              <a className="text-indigo-800 hover:underline" href="#">Privacy Policy</a>.
            </div>
          </form>
        </section>
      </div>
    </div>
  )
}
