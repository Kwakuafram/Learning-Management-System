export default function ClassView() {
  const periods = [
    { time: '08:00 - 08:45', mon: 'Math', tue: 'English', wed: 'Science', thu: 'Math', fri: 'PE' },
    { time: '08:45 - 09:30', mon: 'English', tue: 'Math', wed: 'ICT', thu: 'Science', fri: 'Music' },
  ]
  return (
    <div className="card p-4 overflow-x-auto">
      <div className="flex gap-3 mb-4">
        <select className="input"><option>Basic 2 - A</option></select>
        <button className="btn-primary">Publish</button>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th className="th">Time</th>
            <th className="th">Mon</th>
            <th className="th">Tue</th>
            <th className="th">Wed</th>
            <th className="th">Thu</th>
            <th className="th">Fri</th>
          </tr>
        </thead>
        <tbody>
          {periods.map((p,i)=> (
            <tr key={i}>
              <td className="td pr-4">{p.time}</td>
              <td className="td pr-4">{p.mon}</td>
              <td className="td pr-4">{p.tue}</td>
              <td className="td pr-4">{p.wed}</td>
              <td className="td pr-4">{p.thu}</td>
              <td className="td pr-4">{p.fri}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}