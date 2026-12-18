import { Link, useNavigate } from "react-router-dom";
import { Button, Container, Nav, Navbar } from "react-bootstrap";
import { toast } from "react-toastify";
import axiosInstance from "../services/axiosInstance";
import { useAuth } from "../services/AuthProvider";

const NavbarComp = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axiosInstance.post("/logout");
    } catch {
      // Clear the frontend session even if the backend session has expired.
    }
    logout();
    toast.success("You have been logged out.");
    navigate("/login");
  };

  return (
    <Navbar expand="lg" className="app-navbar" variant="dark">
      <Container>
        <Navbar.Brand as={Link} to={isAuthenticated ? "/" : "/login"}>
          Employee Management
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="employee-navbar" />
        <Navbar.Collapse id="employee-navbar">
          <Nav className="ms-auto align-items-lg-center gap-lg-2">
            {isAuthenticated ? (
              <>
                <Nav.Link as={Link} to="/">Employees</Nav.Link>
                <Nav.Link as={Link} to="/addEmp">Add employee</Nav.Link>
                <Button variant="outline-light" size="sm" onClick={handleLogout}>
                  Log out
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Log in</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarComp;
