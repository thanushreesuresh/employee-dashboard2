import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [view, setView] = useState('grid') // 'grid' or 'table'

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok')
        return res.json()
      })
      .then((data) => {
        if (mounted) setUsers(data)
      })
      .catch((err) => {
        if (mounted) setError(err.message)
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => { mounted = false }
  }, [])

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="m-0">
          <i className="bi bi-speedometer2 me-2"></i>
          Employee Dashboard
        </h2>
        <div className="d-flex gap-2">
          <button 
            className={`btn btn-sm ${view === 'grid' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setView('grid')}
          >
            <i className="bi bi-grid me-1"></i> Grid
          </button>
          <button 
            className={`btn btn-sm ${view === 'table' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setView('table')}
          >
            <i className="bi bi-table me-1"></i> Table
          </button>
          <Link to="/form" className="btn btn-success btn-sm ms-2">
            <i className="bi bi-plus-circle me-1"></i>
            Add Employee
          </Link>
        </div>
      </div>

      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}
      
      {error && (
        <div className="alert alert-danger d-flex align-items-center" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          {error}
        </div>
      )}

      {!loading && !error && view === 'grid' && (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {users.map((user) => (
            <div key={user.id} className="col">
              <div className="card h-100 border-0 shadow-sm hover-shadow">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
                      <i className="bi bi-person fs-4 text-primary"></i>
                    </div>
                    <div>
                      <h5 className="card-title mb-1">{user.name}</h5>
                      <h6 className="card-subtitle text-muted">ID: {user.id}</h6>
                    </div>
                  </div>
                  <p className="card-text">
                    <i className="bi bi-envelope me-2 text-muted"></i>
                    {user.email}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && view === 'table' && (
        <div className="card border-0 shadow-sm">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="bg-light">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}