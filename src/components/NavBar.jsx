import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function NavBar() {
  const loc = useLocation()
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          <i className="bi bi-people-fill me-2"></i>
          EmployeeApp
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu" aria-controls="navMenu" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item me-2">
              <Link 
                className={`nav-link px-3 rounded-pill ${loc.pathname === '/' || loc.pathname === '/employees' ? 'active bg-light text-primary' : ''}`} 
                to="/"
              >
                <i className="bi bi-house-door me-1"></i>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link px-3 rounded-pill ${loc.pathname === '/form' ? 'active bg-light text-primary' : ''}`} 
                to="/form"
              >
                <i className="bi bi-person-plus me-1"></i>
                Employee Form
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
