import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'
import { EmployeeForm } from '../components/EmployeeForm'
import { EmployeeTable } from '../components/EmployeeTable'

export const Dashboard = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState(null)
  const [formLoading, setFormLoading] = useState(false)

  // Fetch employees on component mount
  useEffect(() => {
    fetchEmployees()
  }, [])

  const fetchEmployees = async () => {
    try {
      setLoading(true)
      setError('')
      const { data, error: fetchError } = await supabase
        .from('employees')
        .select('*')
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError

      setEmployees(data || [])
    } catch (err) {
      const message = err.message || 'Failed to load employees'
      setError(message)
      console.error('Fetch employees error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddEmployee = async (formData) => {
    try {
      setFormLoading(true)
      setError('')

      if (editingEmployee) {
        // Update existing employee
        const { error: updateError } = await supabase
          .from('employees')
          .update(formData)
          .eq('id', editingEmployee.id)

        if (updateError) throw updateError
        setSuccess('Employee updated successfully!')
      } else {
        // Create new employee
        const { error: insertError } = await supabase.from('employees').insert([formData])

        if (insertError) throw insertError
        setSuccess('Employee added successfully!')
      }

      // Reset form and refetch
      setShowForm(false)
      setEditingEmployee(null)
      await fetchEmployees()

      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      const message = err.message || 'Failed to save employee'
      setError(message)
      console.error('Save employee error:', err)
    } finally {
      setFormLoading(false)
    }
  }

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee)
    setShowForm(true)
  }

  const handleDeleteEmployee = async (id) => {
    try {
      setError('')
      const { error: deleteError } = await supabase.from('employees').delete().eq('id', id)

      if (deleteError) throw deleteError

      setSuccess('Employee deleted successfully!')
      await fetchEmployees()

      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      const message = err.message || 'Failed to delete employee'
      setError(message)
      console.error('Delete employee error:', err)
    }
  }

  const handleLogout = async () => {
    const result = await logout()
    if (result.success) {
      navigate('/login')
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingEmployee(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Employee Management System</h1>
            {user && (
              <p className="text-sm text-gray-600 mt-1">
                Logged in as: <span className="font-medium">{user.email}</span>
              </p>
            )}
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-700 font-medium">{success}</p>
          </div>
        )}

        {/* Error Message */}
        {error && !showForm && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            {showForm ? (
              <EmployeeForm
                onSubmit={handleAddEmployee}
                loading={formLoading}
                error={error}
                initialData={editingEmployee}
                onCancel={handleCancel}
              />
            ) : (
              <button
                onClick={() => setShowForm(true)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 text-lg"
              >
                + Add New Employee
              </button>
            )}
          </div>

          {/* Table Section */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">
                Employees ({employees.length})
              </h2>
              <button
                onClick={fetchEmployees}
                disabled={loading}
                className="bg-gray-600 hover:bg-gray-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
              >
                {loading ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>

            <EmployeeTable
              employees={employees}
              loading={loading}
              onEdit={handleEditEmployee}
              onDelete={handleDeleteEmployee}
            />
          </div>
        </div>
      </main>
    </div>
  )
}
