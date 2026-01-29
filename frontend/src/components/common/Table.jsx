export default function Table({ columns, data }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left border border-red-900/30">
        
        {/* Header */}
        <thead className="bg-[#2a0f14] text-red-300">
          <tr>
            {columns.map((col, idx) => (
              <th key={idx} className="px-4 py-3 font-medium">
                {col}
              </th>
            ))}
          </tr>
        </thead>

        {/* Body */}
        <tbody className="divide-y divide-red-900/20">
          {data.map((row, idx) => (
            <tr key={idx} className="hover:bg-[#3a0a0a]/40 transition">
              {columns.map((col, i) => (
                <td key={i} className="px-4 py-3 text-[#f2dede]/80">
                  {row[col]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
