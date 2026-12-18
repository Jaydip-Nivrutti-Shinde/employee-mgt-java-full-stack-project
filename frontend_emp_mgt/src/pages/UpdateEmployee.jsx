import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Card, Container, Form, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import axiosInstance from "../services/axiosInstance";

const UpdateEmployee = () => {
  const { eid } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ id: "", name: "", department: "", salary: "" });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    axiosInstance.get(`/getEmp/${eid}`)
      .then(({ data }) => {
        if (!data || !active) {
          if (active) {
            toast.error("Employee record was not found.");
            navigate("/");
          }
          return;
        }
        setFormData({
          id: data.id,
          name: data.name ?? "",
          department: data.department ?? "",
          salary: data.salary ?? "",
        });
      })
      .catch(() => {
        if (active) {
          toast.error("Could not load employee details.");
          navigate("/");
        }
      })
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [eid, navigate]);

  const handleChange = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await axiosInstance.put("/updateEmp", {
        ...formData,
        id: Number(formData.id),
        salary: Number(formData.salary),
      });
      toast.success("Employee updated successfully.");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not update employee.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container className="content-page form-page">
      <Card className="form-card">
        <Card.Body>
          <p className="eyebrow">EMPLOYEE RECORD · #{eid}</p>
          <h1>Update employee</h1>
          {loading ? <div className="loading-state"><Spinner animation="border" role="status" /><span>Loading employee…</span></div> : (
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="employeeId">
                <Form.Label>Employee ID</Form.Label>
                <Form.Control value={formData.id} readOnly disabled />
              </Form.Group>
              <Form.Group className="mb-3" controlId="employeeName">
                <Form.Label>Full name</Form.Label>
                <Form.Control name="name" value={formData.name} onChange={handleChange} maxLength={100} required />
              </Form.Group>
              <Form.Group className="mb-3" controlId="employeeDepartment">
                <Form.Label>Department</Form.Label>
                <Form.Control name="department" value={formData.department} onChange={handleChange} maxLength={100} required />
              </Form.Group>
              <Form.Group className="mb-4" controlId="employeeSalary">
                <Form.Label>Salary</Form.Label>
                <Form.Control type="number" name="salary" value={formData.salary} onChange={handleChange} min="0" step="0.01" required />
              </Form.Group>
              <div className="d-flex gap-2">
                <Button type="submit" disabled={submitting}>{submitting ? "Saving…" : "Save changes"}</Button>
                <Button type="button" variant="outline-secondary" onClick={() => navigate("/")}>Cancel</Button>
              </div>
            </Form>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default UpdateEmployee;
