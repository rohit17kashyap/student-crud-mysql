import React, { useState, useEffect } from 'react';
import axios from 'axios';

const courses = ['BCA', 'MCA', 'BBA', 'MBA', 'B.Tech', 'M.Tech'];

const StudentForm = ({ fetchStudents, editStudent, setEditStudent }) => {
  const [formData, setFormData] = useState({
    name: '', email: '', course: '', address: '', mobile: '', dob: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editStudent) {
      setFormData(editStudent);
    }
  }, [editStudent]);

  const validate = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    } else if (!/^[a-zA-Z\s]+$/.test(formData.name)) {
      newErrors.name = 'Name must contain only alphabets';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }

    // Course validation
    if (!formData.course) {
      newErrors.course = 'Please select a course';
    }

    // Address validation
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    } else if (!/^[a-zA-Z0-9\s,.-]{5,}$/.test(formData.address)) {
      newErrors.address = 'Enter a valid address (min 5 characters)';
    }

    // Mobile validation
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      newErrors.mobile = 'Enter a valid 10-digit Indian mobile number';
    }

    // DOB validation
    if (!formData.dob) {
      newErrors.dob = 'Date of birth is required';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      if (editStudent) {
        await axios.put(`http://localhost:5000/students/${editStudent.id}`, formData);
        alert('Student updated successfully ✅');
        setEditStudent(null);
      } else {
        await axios.post('http://localhost:5000/students', formData);
        alert('Student added successfully ✅');
      }

      setFormData({ name: '', email: '', course: '', address: '', mobile: '', dob: '' });
      setErrors({});
      fetchStudents();
    } catch (error) {
      alert('Something went wrong ❌');
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', course: '', address: '', mobile: '', dob: '' });
    setErrors({});
    setEditStudent(null);
  };

  return (
    <div className="card p-4 mb-4 shadow">
      <h3 className="mb-3">{editStudent ? 'Edit Student' : 'Add Student'}</h3>

      {/* Name */}
      <div className="mb-3">
        <label className="form-label">Full Name</label>
        <input
          type="text"
          name="name"
          className={`form-control ${errors.name ? 'is-invalid' : ''}`}
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter full name"
        />
        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
      </div>

      {/* Email */}
      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          type="text"
          name="email"
          className={`form-control ${errors.email ? 'is-invalid' : ''}`}
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email"
        />
        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
      </div>

      {/* Course */}
      <div className="mb-3">
        <label className="form-label">Course</label>
        <select
          name="course"
          className={`form-select ${errors.course ? 'is-invalid' : ''}`}
          value={formData.course}
          onChange={handleChange}
        >
          <option value="">-- Select Course --</option>
          {courses.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        {errors.course && <div className="invalid-feedback">{errors.course}</div>}
      </div>

      {/* Address */}
      <div className="mb-3">
        <label className="form-label">Address</label>
        <input
          type="text"
          name="address"
          className={`form-control ${errors.address ? 'is-invalid' : ''}`}
          value={formData.address}
          onChange={handleChange}
          placeholder="Enter address"
        />
        {errors.address && <div className="invalid-feedback">{errors.address}</div>}
      </div>

      {/* Mobile */}
      <div className="mb-3">
        <label className="form-label">Mobile No</label>
        <input
          type="text"
          name="mobile"
          className={`form-control ${errors.mobile ? 'is-invalid' : ''}`}
          value={formData.mobile}
          onChange={handleChange}
          placeholder="Enter 10-digit mobile number"
        />
        {errors.mobile && <div className="invalid-feedback">{errors.mobile}</div>}
      </div>

      {/* DOB */}
      <div className="mb-3">
        <label className="form-label">Date of Birth</label>
        <input
          type="date"
          name="dob"
          className={`form-control ${errors.dob ? 'is-invalid' : ''}`}
          value={formData.dob}
          onChange={handleChange}
        />
        {errors.dob && <div className="invalid-feedback">{errors.dob}</div>}
      </div>

      {/* Buttons */}
      <div className="d-flex gap-2">
        <button className="btn btn-primary" onClick={handleSubmit}>
          {editStudent ? 'Update Student' : 'Add Student'}
        </button>
        <button className="btn btn-secondary" onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default StudentForm;