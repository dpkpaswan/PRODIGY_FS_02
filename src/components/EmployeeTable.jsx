import React from 'react'

export const EmployeeTable = ({ employees, loading, onEdit, onDelete }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading employees...</p>
        </div>
      </div>
    )
  }

  if (employees.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow-md">
        <p className="text-gray-600 text-lg">No employees found. Add one to get started!</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow-md">
      <table className="w-full">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Name</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Email</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Position</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Salary</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {employees.map((employee) => (
            <tr key={employee.id} className="hover:bg-gray-50 transition">
              <td className="px-6 py-4 text-sm text-gray-900 font-medium">{employee.name}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{employee.email}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{employee.position}</td>
              <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                ${parseFloat(employee.salary).toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </td>
              <td className="px-6 py-4 text-sm space-x-2">
                <button
                  onClick={() => onEdit(employee)}
                  className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg transition duration-200"
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    if (
                      window.confirm(
                        `Are you sure you want to delete ${employee.name}? This action cannot be undone.`
                      )
                    ) {
                      onDelete(employee.id)
                    }
                  }}
                  className="inline-block bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition duration-200"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
