import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Card, Container, Form } from "react-bootstrap";
import { toast } from "react-toastify";
import axiosInstance from "../services/axiosInstance";

const Registration = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    password: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await axiosInstance.post("/register", formData);
      toast.success("Account created. You can now log in.");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container className="form-page">
      <Card className="form-card">
        <Card.Body>
          <p className="eyebrow">GET STARTED</p>
          <h1>Create your account</h1>
          <p className="text-secondary mb-4">Register to manage employee records.</p>
          <Form onSubmit={handleSubmit}>
            <div className="form-row">
              <Form.Group className="mb-3" controlId="firstName">
                <Form.Label>First name</Form.Label>
                <Form.Control name="firstName" value={formData.firstName} onChange={handleChange} autoComplete="given-name" required />
              </Form.Group>
              <Form.Group className="mb-3" controlId="lastName">
                <Form.Label>Last name</Form.Label>
                <Form.Control name="lastName" value={formData.lastName} onChange={handleChange} autoComplete="family-name" required />
              </Form.Group>
            </div>
            <Form.Group className="mb-3" controlId="username">
              <Form.Label>Username</Form.Label>
              <Form.Control name="username" value={formData.username} onChange={handleChange} autoComplete="username" required />
            </Form.Group>
            <Form.Group className="mb-4" controlId="password">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" name="password" value={formData.password} onChange={handleChange} autoComplete="new-password" minLength={6} required />
              <Form.Text className="text-secondary">Use at least 6 characters.</Form.Text>
            </Form.Group>
            <Button className="w-100" type="submit" disabled={submitting}>
              {submitting ? "Creating account…" : "Create account"}
            </Button>
          </Form>
          <p className="form-footer">Already registered? <Link to="/login">Log in</Link></p>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Registration;
