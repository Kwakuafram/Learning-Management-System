import { useAuth } from '../auth/AuthProvider'

export default function Topbar() {
  const { logout } = useAuth()
  return (
    <header className="flex items-center justify-between px-6 h-14 border-b border-slate-200 bg-white">
      <div className="text-sm text-slate-500">Academic Year 2025/2026 · Term 1</div>
      <div className="flex items-center gap-3">
        <button className="btn-ghost" onClick={logout}>Logout</button>
      </div>
    </header>
  )
}