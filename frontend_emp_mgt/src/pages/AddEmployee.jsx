import { useState } from "react";
import { Button, Card, Container, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../services/axiosInstance";

const AddEmployee = () => {
  const [formData, setFormData] = useState({ name: "", department: "", salary: "" });
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await axiosInstance.post("/addEmployee", {
        ...formData,
        salary: Number(formData.salary),
      });
      toast.success("Employee added successfully.");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not add employee.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  return (
    <Container className="content-page form-page">
      <Card className="form-card">
        <Card.Body>
          <p className="eyebrow">EMPLOYEE RECORD</p>
          <h1>Add employee</h1>
          <p className="text-secondary mb-4">Enter the employee details below.</p>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="employeeName">
              <Form.Label>Full name</Form.Label>
              <Form.Control name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Alex Morgan" maxLength={100} required />
            </Form.Group>
            <Form.Group className="mb-3" controlId="employeeDepartment">
              <Form.Label>Department</Form.Label>
              <Form.Control name="department" value={formData.department} onChange={handleChange} placeholder="e.g. Finance" maxLength={100} required />
            </Form.Group>
            <Form.Group className="mb-4" controlId="employeeSalary">
              <Form.Label>Salary</Form.Label>
              <Form.Control type="number" name="salary" value={formData.salary} onChange={handleChange} placeholder="Enter salary" min="0" step="0.01" required />
            </Form.Group>
            <div className="d-flex gap-2">
              <Button type="submit" disabled={submitting}>{submitting ? "Saving…" : "Save employee"}</Button>
              <Button type="button" variant="outline-secondary" onClick={() => navigate("/")}>Cancel</Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default AddEmployee;
