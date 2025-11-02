import { useMemo, useState } from 'react'
import DataTable from '../../components/DataTable'
import { useStudents } from '../../api/hooks'

export default function StudentsList() {
  const [q, setQ] = useState('')
  const [classId, setClassId] = useState('')
  const { data, isLoading } = useStudents({ q, class_id: classId })

  const rows = data?.data ?? []
  const columns = useMemo(() => [
    { key: 'student_no', header: 'Student No' },
    { key: 'first_name', header: 'First Name' },
    { key: 'last_name', header: 'Last Name' },
    { key: 'class_name', header: 'Class' },
  ] as any, [])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 items-end">
        <div>
          <label className="label">Search</label>
          <input className="input" placeholder="Name or student no" value={q} onChange={e=>setQ(e.target.value)} />
        </div>
        <div>
          <label className="label">Class</label>
          <select className="input" value={classId} onChange={e=>setClassId(e.target.value)}>
            <option value="">All</option>
            <option value="basic1">Basic 1</option>
            <option value="basic2">Basic 2</option>
          </select>
        </div>
        <button className="btn-primary">Add Student</button>
      </div>

      {isLoading ? (
        <div className="card p-6">Loading students…</div>
      ) : (
        <DataTable columns={columns} rows={rows} />
      )}
    </div>
  )
}