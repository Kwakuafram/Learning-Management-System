export default function Dashboard() {
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
      {[{label:'Total Students', value: 624}, {label:'Today\'s Attendance', value:'91%'}, {label:'Outstanding Fees', value:'GHS 12,430'}].map(c => (
        <div key={c.label} className="card p-5">
          <div className="text-slate-500 text-sm">{c.label}</div>
          <div className="text-2xl font-semibold mt-2">{c.value}</div>
        </div>
      ))}
      <div className="card p-5 md:col-span-2">
        <div className="font-medium mb-2">Announcements</div>
        <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
          <li>PTA meeting on Friday at 3pm.</li>
          <li>Mid-term exams start next week.</li>
        </ul>
      </div>
    </div>
  )
}