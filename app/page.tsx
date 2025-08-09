"use client";
import { useState, useEffect } from "react";
import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";
import { getEmployees } from "./services/employeeService";
import "./globals.css";

export default function Page() {
  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    const data = await getEmployees();
    setEmployees(data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div>
      <h1 className="title">Employee Management System</h1>
      <EmployeeForm fetchEmployees={fetchEmployees} />
      <EmployeeList employees={employees} fetchEmployees={fetchEmployees}/>
    </div>
  );
}
