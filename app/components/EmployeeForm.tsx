"use client";
import { useState } from "react";
import { addEmployee } from "../services/employeeService";

const EmployeeForm = ({ fetchEmployees }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!firstName || !lastName || !email) {
        setError("All fields are required.");
        return;
    }

    setError("");

    await addEmployee({ firstName, lastName, email });

    fetchEmployees();

    setFirstName("");
    setLastName("");
    setEmail("");
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      {error && <p className="error">{error}</p>}
      <input
        type="text"
        placeholder="First Name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        className="input-field"
      />
      <input
        type="text"
        placeholder="Last Name"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
        className="input-field"
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="input-field"
      />
      <button type="submit" className="submit-btn">
        Add Employee
      </button>
    </form>
  );
};

export default EmployeeForm;
