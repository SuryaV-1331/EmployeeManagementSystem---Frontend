const BASE_URL = "http://localhost:8080/api/employees";

export const getEmployees = async () => {
  const response = await fetch(BASE_URL);

  return response.json();
};

export const addEmployee = async (employee: any) => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee),
  });

  return response.json();
};

export const deleteEmployee = async (id: number) => {
  await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
};

export const getEmployeeById = async (id: number) => {
  const response = await fetch(`${BASE_URL}/${id}`);

  return response.json();
};

export const updateEmployee = async (id: number, updatedEmployee: any) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedEmployee),
  });

  return response.json();
};
