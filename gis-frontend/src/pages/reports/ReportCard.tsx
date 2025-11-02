export default function ReportCard() {
  return (
    <div className="space-y-4">
      <div className="card p-4">
        <div className="grid md:grid-cols-4 gap-3">
          <select className="input"><option>Student</option></select>
          <select className="input"><option>Year 2025/2026</option></select>
          <select className="input"><option>Term 1</option></select>
          <button className="btn-primary">Generate PDF</button>
        </div>
      </div>
      <div className="card p-6">
        <div className="text-slate-500 text-sm mb-2">Preview</div>
        <div className="border rounded-xl p-6">
          <div className="font-semibold">Greenwich International School</div>
          <div className="text-sm text-slate-600">Term 1 Report — Ama Boateng</div>
          <hr className="my-4" />
          <table className="table">
            <thead><tr><th className="th">Subject</th><th className="th">Score</th><th className="th">Grade</th></tr></thead>
            <tbody>
              <tr><td className="td pr-4">Mathematics</td><td className="td">84</td><td className="td">A</td></tr>
              <tr><td className="td pr-4">English</td><td className="td">76</td><td className="td">B+</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}