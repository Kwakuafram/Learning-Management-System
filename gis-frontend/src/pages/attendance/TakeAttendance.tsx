import { useEffect, useState } from 'react'
import { useBulkAttendance, useStudents } from '../../api/hooks'

export default function TakeAttendance() {
  const [selectedClassId, setSelectedClassId] = useState('')
  const [date, setDate] = useState(() => new Date().toISOString().slice(0,10))
  const { data } = useStudents({ class_id: selectedClassId })
  const bulk = useBulkAttendance()
  const students = data?.data ?? []

  const [rows, setRows] = useState<any[]>([])
  useEffect(() => {
    setRows(students.map((s: any) => ({ student_id: s.id, date, status: 'present' })))
  }, [students, date])

  const setStatus = (student_id: string, status: string) => setRows(prev => prev.map(r => r.student_id===student_id ? { ...r, status } : r))
  const submit = () => bulk.mutate({ classId: selectedClassId || 'CLASS-ID', rows })

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 items-end">
        <div>
          <label className="label">Class</label>
          <select className="input" value={selectedClassId} onChange={e=>setSelectedClassId(e.target.value)}>
            <option value="">Select class</option>
            <option value="basic2-a">Basic 2 - A</option>
          </select>
        </div>
        <div>
          <label className="label">Date</label>
          <input type="date" className="input" value={date} onChange={e=>setDate(e.target.value)} />
        </div>
        <button onClick={submit} className="btn-primary">Save Attendance</button>
      </div>

      <div className="card p-4 overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th className="th">Student</th>
              <th className="th">Present</th>
              <th className="th">Absent</th>
              <th className="th">Late</th>
              <th className="th">Excused</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s: any) => {
              const r = rows.find(r => r.student_id === s.id)
              const status = r?.status || 'present'
              return (
                <tr key={s.id}>
                  <td className="td pr-4">{s.first_name} {s.last_name}</td>
                  {['present','absent','late','excused'].map(st => (
                    <td key={st} className="td">
                      <input type="radio" name={`st-${s.id}`} checked={status===st} onChange={()=>setStatus(s.id, st)} />
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}