  import { Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import StudentsList from './pages/students/StudentsList'
import TakeAttendance from './pages/attendance/TakeAttendance'
import Marks from './pages/gradebook/Marks'
import Invoices from './pages/fees/Invoices'
import ReportCard from './pages/reports/ReportCard'
import ClassView from './pages/timetable/ClassView'
import { ProtectedRoute } from './routes/ProtectedRoute'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={<ProtectedRoute><AppLayout /></ProtectedRoute>}
      >
        <Route index element={<Dashboard />} />
        <Route path="students" element={<StudentsList />} />
        <Route path="attendance" element={<TakeAttendance />} />
        <Route path="gradebook" element={<Marks />} />
        <Route path="fees" element={<Invoices />} />
        <Route path="reports" element={<ReportCard />} />
        <Route path="timetable" element={<ClassView />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}