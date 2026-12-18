import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Card, Container, Form } from "react-bootstrap";
import { toast } from "react-toastify";
import { useAuth } from "../services/AuthProvider";
import axiosInstance from "../services/axiosInstance";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await axiosInstance.post("/login", { username, password });
      login();
      toast.success("Welcome back.");
      navigate("/", { replace: true });
    } catch (error) {
      toast.error(error.response?.data || "Unable to log in. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container className="form-page">
      <Card className="form-card">
        <Card.Body>
          <p className="eyebrow">EMPLOYEE MANAGEMENT</p>
          <h1>Welcome back</h1>
          <p className="text-secondary mb-4">Log in to continue to your workspace.</p>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="loginUsername">
              <Form.Label>Username</Form.Label>
              <Form.Control type="text" placeholder="Enter your username" autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} required />
            </Form.Group>
            <Form.Group className="mb-4" controlId="loginPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" placeholder="Enter your password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
            </Form.Group>
            <Button className="w-100" type="submit" disabled={submitting}>
              {submitting ? "Logging in…" : "Log in"}
            </Button>
          </Form>
          <p className="form-footer">New here? <Link to="/register">Create an account</Link></p>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Login;
