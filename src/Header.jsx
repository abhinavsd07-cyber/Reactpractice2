import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark" className="p-3 ">
        <Container>
          <Navbar.Brand href="#home" className="fs-3 ">React js</Navbar.Brand>
          <Nav className="ms-auto">
            <Link to={'/'||'/home'} className="fs-4 me-4 text-light" style={{textDecoration:"none"}}>Home</Link>
            <Link to={'/about'}   className="fs-4 me-4 text-light" style={{textDecoration:"none"}}>About</Link>
            <Link to={'/features'}   className="fs-4 me-4 text-light" style={{textDecoration:"none"}}>Features</Link>
            <Link to={'/components'}   className="fs-4 me-4 text-light" style={{textDecoration:"none"}}>Components</Link>
          </Nav>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
