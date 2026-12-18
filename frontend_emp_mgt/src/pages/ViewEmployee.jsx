import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Container, Spinner, Table } from "react-bootstrap";
import { toast } from "react-toastify";
import axiosInstance from "../services/axiosInstance";

const salaryFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

const formatRegistrationDate = (date) => {
  if (!date) return "Not recorded";
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
};

const ViewEmployee = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();
  const totalSalary = employees.reduce((total, employee) => total + (Number(employee.salary) || 0), 0);

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    setLoadError(false);
    try {
      const { data } = await axiosInstance.get("/getAllEmps");
      setEmployees(Array.isArray(data) ? data : []);
    } catch {
      setLoadError(true);
      toast.error("Could not load employees. Please check the server and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const deleteEmployee = async (employee) => {
    if (!window.confirm(`Delete ${employee.name}'s employee record?`)) return;
    setDeletingId(employee.id);
    try {
      await axiosInstance.delete(`/deleteEmp/${employee.id}`);
      setEmployees((current) => current.filter((item) => item.id !== employee.id));
      toast.success("Employee deleted.");
    } catch {
      toast.error("Could not delete employee.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <Container className="content-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h1>Employees</h1>
          <p className="text-secondary mb-0">View and manage your employee records.</p>
        </div>
        <Button onClick={() => navigate("/addEmp")}>＋ Add employee</Button>
      </div>
      <section className="summary-grid" aria-label="Employee summary">
        <article className="summary-card">
          <div className="summary-icon employees-icon" aria-hidden="true">E</div>
          <div><p>Total employees</p><strong>{loading ? "—" : employees.length}</strong></div>
        </article>
        <article className="summary-card">
          <div className="summary-icon salary-icon" aria-hidden="true">₹</div>
          <div><p>Total salary</p><strong>{loading ? "—" : salaryFormatter.format(totalSalary)}</strong></div>
        </article>
      </section>
      <section className="table-card" aria-label="Employee list">
        <div className="table-heading">
          <div>
            <h2>Employee directory</h2>
            <span>{employees.length} {employees.length === 1 ? "record" : "records"}</span>
          </div>
          <Button variant="outline-secondary" size="sm" onClick={fetchEmployees} disabled={loading}>
            Refresh
          </Button>
        </div>
        {loading ? (
          <div className="loading-state"><Spinner animation="border" role="status" /><span>Loading employees…</span></div>
        ) : loadError ? (
          <div className="empty-state"><h3>Employees could not be loaded</h3><p>Make sure the backend is running, then try again.</p><Button onClick={fetchEmployees}>Try again</Button></div>
        ) : employees.length === 0 ? (
          <div className="empty-state"><h3>No employees yet</h3><p>Add your first employee to get started.</p><Button onClick={() => navigate("/addEmp")}>Add employee</Button></div>
        ) : (
          <div className="table-responsive">
            <Table hover className="employee-table mb-0">
              <thead><tr><th scope="col">ID</th><th scope="col">Name</th><th scope="col">Department</th><th scope="col">Salary</th><th scope="col">Registration date</th><th scope="col" className="text-end">Actions</th></tr></thead>
              <tbody>{employees.map((employee) => (
                <tr key={employee.id}>
                  <td className="text-secondary">#{employee.id}</td>
                  <td className="fw-semibold">{employee.name}</td>
                  <td><span className="department-badge">{employee.department}</span></td>
                  <td>{salaryFormatter.format(Number(employee.salary) || 0)}</td>
                  <td>{formatRegistrationDate(employee.registrationDate)}</td>
                  <td><div className="table-actions">
                    <Button size="sm" variant="outline-primary" onClick={() => navigate(`/updateEmp/${employee.id}`)}>Edit</Button>
                    <Button size="sm" variant="outline-danger" onClick={() => deleteEmployee(employee)} disabled={deletingId === employee.id}>{deletingId === employee.id ? "Deleting…" : "Delete"}</Button>
                  </div></td>
                </tr>
              ))}</tbody>
            </Table>
          </div>
        )}
      </section>
    </Container>
  );
};

export default ViewEmployee;
