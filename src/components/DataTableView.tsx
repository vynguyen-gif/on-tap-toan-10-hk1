import React from 'react';
import type { DataTable } from '../types/exam';

export const DataTableView: React.FC<{ table: DataTable }> = ({ table }) => {
  return (
    <div className="my-3 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-2xs">
      <table className="w-full text-sm border-collapse text-center">
        <thead>
          <tr className="bg-indigo-50/80 text-slate-800 border-b border-slate-200">
            {table.headers.map((h, i) => (
              <th
                key={i}
                className={`px-3.5 py-2 font-semibold whitespace-nowrap ${
                  i === 0 ? 'text-left bg-indigo-100/60 border-r border-slate-200' : 'border-l border-slate-200'
                }`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rIdx) => (
            <tr key={rIdx} className="border-b last:border-b-0 border-slate-100">
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`px-3.5 py-2 font-medium ${
                    cIdx === 0
                      ? 'text-left bg-slate-50 font-semibold text-slate-700 border-r border-slate-200 whitespace-nowrap'
                      : 'text-slate-700 border-l border-slate-100 font-mono'
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
