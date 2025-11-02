import { useState } from 'react'

export default function Marks() {
  const [rows, setRows] = useState([
    { id: '1', student: 'Ama Boateng', score: 78 },
    { id: '2', student: 'Kofi Mensah', score: 84 },
  ])
  const update = (id:string, score:number) => setRows(prev => prev.map(r => r.id===id?{...r,score}:r))
  return (
    <div className="space-y-4">
      <div className="card p-4">
        <div className="flex gap-3 flex-wrap">
          <select className="input"><option>Basic 2 - A</option></select>
          <select className="input"><option>Mathematics</option></select>
          <select className="input"><option>Quiz (10%)</option></select>
          <button className="btn-primary">Save Marks</button>
        </div>
      </div>
      <div className="card p-4">
        <table className="table">
          <thead><tr><th className="th">Student</th><th className="th">Score</th></tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id}>
                <td className="td pr-4">{r.student}</td>
                <td className="td"><input className="input w-32" type="number" value={r.score} onChange={e=>update(r.id, Number(e.target.value))} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}