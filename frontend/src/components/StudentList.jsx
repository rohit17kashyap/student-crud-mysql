import React from 'react';

const StudentList = ({ students, deleteStudent, setEditStudent }) => {
  return (
    <div className="card p-4 shadow">
      <h3 className="mb-3">Student Records</h3>

      {students.length === 0 ? (
        <div className="alert alert-info">No students found. Add one above!</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover text-center">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Address</th>
                <th>Mobile</th>
                <th>DOB</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student.id}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                  <td>{student.address}</td>
                  <td>{student.mobile}</td>
                  <td>{student.dob ? student.dob.substring(0, 10) : ''}</td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => setEditStudent(student)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => {
                        if (window.confirm('Are you sure you want to delete this student?')) {
                          deleteStudent(student.id);
                        }
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentList;