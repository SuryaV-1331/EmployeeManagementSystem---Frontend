"use client";
import { useState } from "react";
import { deleteEmployee, updateEmployee } from "../services/employeeService";

function EmployeeList({ employees, fetchEmployees }) {
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const handleDelete = async (id: number) => {
    await deleteEmployee(id);
    fetchEmployees();
  };

  const handleUpdateClick = (employee: any) => {
    setSelectedEmployee(employee);
    setFirstName(employee.firstName);
    setLastName(employee.lastName);
    setEmail(employee.email);
  };

  const handleUpdateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedEmployee) {
      await updateEmployee(selectedEmployee.id, { firstName, lastName, email });
      setSelectedEmployee(null);
      fetchEmployees();
    }
  };

  return (
    <div className="container">
      <h1 className="title">Employee List</h1>
      <table className="employee-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp: any) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.firstName}</td>
              <td>{emp.lastName}</td>
              <td>{emp.email}</td>
              <td className="action-cell">
                <button className="update-btn" onClick={() => handleUpdateClick(emp)}>
                  Update
                </button>
                <button className="delete-btn" onClick={() => handleDelete(emp.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedEmployee && (
        <div className="update-form">
          <h2>Update Employee</h2>
          <form onSubmit={handleUpdateSubmit}>
            <input type="text" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
            <input type="text" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <div className="form-buttons">
              <button type="submit" className="save-btn">Save</button>
              <button type="button" className="cancel-btn" onClick={() => setSelectedEmployee(null)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default EmployeeList;
