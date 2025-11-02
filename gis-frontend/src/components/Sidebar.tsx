import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Users, ClipboardCheck, BookOpen, Receipt, FileText, Calendar } from 'lucide-react'

const Nav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/students', label: 'Students', icon: Users },
  { to: '/attendance', label: 'Attendance', icon: ClipboardCheck },
  { to: '/gradebook', label: 'Gradebook', icon: BookOpen },
  { to: '/fees', label: 'Fees', icon: Receipt },
  { to: '/reports', label: 'Report Cards', icon: FileText },
  { to: '/timetable', label: 'Timetable', icon: Calendar },
]

export default function Sidebar() {
  return (
    <aside className="bg-white border-r border-slate-200 p-4">
      <div className="text-xl font-semibold mb-6">Greenwich SMS</div>
      <nav className="space-y-1">
        {Nav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-xl transition ${isActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-slate-100'}`}
          >
            <Icon size={18} />
            <span className="text-sm">{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}