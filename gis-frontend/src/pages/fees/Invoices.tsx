export default function Invoices() {
  const rows = [
    { id: 'i1', number: 'INV-0001', student: 'Ama Boateng', term: 'T1', total: '1500.00', balance: '500.00' },
    { id: 'i2', number: 'INV-0002', student: 'Kofi Mensah', term: 'T1', total: '1500.00', balance: '0.00' },
  ]
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="font-medium">Invoices</div>
        <button className="btn-primary">New Invoice</button>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th className="th">Number</th><th className="th">Student</th><th className="th">Term</th><th className="th">Total</th><th className="th">Balance</th><th className="th">Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.id} className="hover:bg-slate-50">
              <td className="td pr-4">{r.number}</td>
              <td className="td pr-4">{r.student}</td>
              <td className="td pr-4">{r.term}</td>
              <td className="td pr-4">GHS {r.total}</td>
              <td className="td pr-4">GHS {r.balance}</td>
              <td className="td"><button className="btn-ghost">Receipt</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}