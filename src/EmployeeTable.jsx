import React, { useState } from 'react';
import './EmployeeTable.css';

const initialData = [
  { name: 'Alice', department: 'Engineering', salary: 75000 },
  { name: 'Bob', department: 'Marketing', salary: 62000 },
  { name: 'Charlie', department: 'HR', salary: 58000 },
  { name: 'Diana', department: 'Engineering', salary: 80000 },
  { name: 'Ethan', department: 'Sales', salary: 67000 },
];

const EmployeeTable = () => {
  const [data, setData] = useState(initialData);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const sortBy = (key) => {
    const direction =
      sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc';

    const sorted = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    setSortConfig({ key, direction });
    setData(sorted);
  };

  return (
    <table className="employee-table">
      <thead>
        <tr>
          <th onClick={() => sortBy('name')}>
            Name {sortConfig.key === 'name' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
          </th>
          <th onClick={() => sortBy('department')}>
            Department {sortConfig.key === 'department' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
          </th>
          <th onClick={() => sortBy('salary')}>
            Salary {sortConfig.key === 'salary' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
          </th>
        </tr>
      </thead>
      <tbody>
        {data.map((emp, index) => (
          <tr key={index}>
            <td>{emp.name}</td>
            <td>{emp.department}</td>
            <td>{emp.salary}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default EmployeeTable;
