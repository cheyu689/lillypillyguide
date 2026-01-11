interface Column {
  header: string
  values: string[]
}

export default function CompareOptionsTable({
  rows,
  columns,
}: {
  rows: string[]
  columns: Column[]
}) {
  return (
    <section className="section-container">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Compare Options</h2>
      <p className="text-gray-600 mb-6">
        Use this table to compare different approaches or varieties at a glance.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 rounded-lg overflow-hidden text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-4 py-3 font-semibold border-b border-r border-gray-200 w-40">
                Option
              </th>
              {columns.map((col) => (
                <th
                  key={col.header}
                  className="text-left px-4 py-3 font-semibold border-b border-gray-200"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={row} className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-4 py-3 font-medium border-b border-r border-gray-200">{row}</td>
                {columns.map((col) => (
                  <td key={col.header} className="px-4 py-3 border-b border-gray-200">
                    {col.values[rowIndex]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
