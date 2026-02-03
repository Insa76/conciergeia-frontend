// src/components/ui/Table.js
import React from 'react';

const Table = ({ columns, data, onRowClick, loading, emptyMessage = "No hay datos disponibles" }) => {
  if (loading) return <div className="text-center py-4">Cargando...</div>;
  if (!data || data.length === 0) return <div className="text-center py-4 text-gray-500">{emptyMessage}</div>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white dark:bg-gray-800 shadow rounded-lg">
        <thead className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 uppercase text-sm leading-normal">
          <tr>
            {columns.map((col, i) => (
              <th key={i} className="py-3 px-6 text-left">{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody className="text-gray-600 dark:text-gray-300 text-sm font-light">
          {data.map((row, i) => (
            <tr
              key={i}
              onClick={() => onRowClick && onRowClick(row)}
              className={`border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors ${onRowClick ? 'hover:shadow' : ''}`}
            >
              {columns.map((col, j) => (
                <td key={j} className="py-3 px-6 text-left">
                  {col.render ? col.render(row) : row[col.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;