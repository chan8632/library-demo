import React from "react";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import "./HomePage.style.css";
const HomePage = () => {
  return (
    <div className="search-banner text-warning">
      <Navbar expand="lg">
        <Container fluid>
          <div>
            <h1>코딩 알려주는 누나</h1>
            <h2>..님 환영합니다!</h2>
          </div>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>
        </Container>
      </Navbar>
    </div>
  );
};

export default HomePage;
