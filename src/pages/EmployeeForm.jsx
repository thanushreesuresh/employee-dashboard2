import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function EmployeeForm() {
  const [form, setForm] = useState({ name: '', designation: '', location: '', salary: '' })
  const [submitted, setSubmitted] = useState(null)

  function onChange(e) {
    const { name, value } = e.target
    setForm((s) => ({ ...s, [name]: value }))
  }

  function onSubmit(e) {
    e.preventDefault()
    // Requirement: No need to post data. We'll just display a local confirmation.
    setSubmitted(form)
    // Reset form after submission
    setForm({ name: '', designation: '', location: '', salary: '' })
  }

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="card-title m-0">
                  <i className="bi bi-person-plus-fill me-2"></i>
                  New Employee
                </h2>
                <Link to="/" className="btn btn-outline-primary btn-sm">
                  <i className="bi bi-arrow-left me-1"></i>
                  Back to Dashboard
                </Link>
              </div>

              <form onSubmit={onSubmit} className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">
                    <i className="bi bi-person me-1"></i>
                    Name
                  </label>
                  <input 
                    className="form-control form-control-lg" 
                    name="name" 
                    value={form.name} 
                    onChange={onChange}
                    placeholder="Enter employee name"
                    required 
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">
                    <i className="bi bi-briefcase me-1"></i>
                    Designation
                  </label>
                  <input 
                    className="form-control form-control-lg" 
                    name="designation" 
                    value={form.designation} 
                    onChange={onChange}
                    placeholder="Enter designation"
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">
                    <i className="bi bi-geo-alt me-1"></i>
                    Location
                  </label>
                  <input 
                    className="form-control form-control-lg" 
                    name="location" 
                    value={form.location} 
                    onChange={onChange}
                    placeholder="Enter location"
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">
                    <i className="bi bi-currency-dollar me-1"></i>
                    Salary
                  </label>
                  <input 
                    className="form-control form-control-lg" 
                    name="salary" 
                    value={form.salary} 
                    onChange={onChange}
                    placeholder="Enter salary"
                    type="number"
                  />
                </div>
                <div className="col-12 mt-4">
                  <button className="btn btn-primary btn-lg w-100" type="submit">
                    <i className="bi bi-check-circle me-2"></i>
                    Submit Employee Details
                  </button>
                </div>
              </form>

              {submitted && (
                <div className="alert alert-success mt-4">
                  <h5 className="alert-heading">
                    <i className="bi bi-check-circle-fill me-2"></i>
                    Employee Details Submitted!
                  </h5>
                  <hr />
                  <div className="row">
                    <div className="col-md-6">
                      <p className="mb-1"><strong>Name:</strong> {submitted.name}</p>
                      <p className="mb-1"><strong>Designation:</strong> {submitted.designation}</p>
                    </div>
                    <div className="col-md-6">
                      <p className="mb-1"><strong>Location:</strong> {submitted.location}</p>
                      <p className="mb-1"><strong>Salary:</strong> {submitted.salary}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}