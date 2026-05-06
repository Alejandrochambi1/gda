import React from 'react';

const DataTable = ({ columns, data }) => {
  const tableData = Array.isArray(data) ? data : [];

  return (
    <div style={{ overflowX: 'auto', width: '100%' }}>
      <table style={{ 
        width: '100%', borderCollapse: 'collapse', 
        fontSize: '0.875rem', textAlign: 'left' 
      }}>
        <thead style={{ backgroundColor: 'var(--color-surface-hover)', borderBottom: '1px solid var(--color-border)' }}>
          <tr>
            {columns.map((col, idx) => (
              <th key={idx} style={{ padding: '0.75rem 1rem', fontWeight: '600', color: 'var(--color-text-muted)' }}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableData.length === 0 ? (
            <tr>
              <td colSpan={columns.length} style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                No hay datos disponibles
              </td>
            </tr>
          ) : (
            tableData.map((row, rowIndex) => (
              <tr key={rowIndex} style={{ borderBottom: '1px solid var(--color-border)', transition: 'background-color var(--transition-fast)' }} className="table-row-hover">
                {columns.map((col, colIndex) => (
                  <td key={colIndex} style={{ padding: '1rem' }}>
                    {col.cell ? col.cell(row) : row[col.accessor]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
      <style>{`
        .table-row-hover:hover {
          background-color: var(--color-surface-hover);
        }
      `}</style>
    </div>
  );
};

export default DataTable;
