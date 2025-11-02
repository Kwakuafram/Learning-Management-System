import React from 'react'

type Col<T> = { key: keyof T; header: string; render?: (row: T) => React.ReactNode }

export default function DataTable<T extends { id: string }>({ columns, rows }: { columns: Col<T>[]; rows: T[] }) {
  return (
    <div className="card p-4 overflow-x-auto">
      <table className="table">
        <thead>
          <tr>
            {columns.map(c => (<th key={String(c.key)} className="th">{c.header}</th>))}
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.id} className="hover:bg-slate-50">
              {columns.map(c => (
                <td key={String(c.key)} className="td pr-4">
                  {c.render ? c.render(r) : String(r[c.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}