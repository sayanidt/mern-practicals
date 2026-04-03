import React, { useState } from 'react';
import { Navbar, Nav, Container, Form, InputGroup, Button, Badge } from 'react-bootstrap';
import { FiSearch, FiBriefcase, FiBell } from 'react-icons/fi';

function NavBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <Navbar expand="lg" className="custom-navbar" sticky="top">
      <Container fluid className="px-4">
        {/* Brand */}
        <Navbar.Brand href="#" className="brand-logo d-flex align-items-center gap-2">
          <div className="brand-icon">
            <FiBriefcase size={22} />
          </div>
          <span className="brand-text">
            Job<span className="brand-accent">Sphere</span>
          </span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav" className="custom-toggler" />

        <Navbar.Collapse id="main-nav">
          {/* Search Bar */}
          <Form onSubmit={handleSearch} className="mx-auto my-2 my-lg-0 search-form">
            <InputGroup className="search-input-group">
              <InputGroup.Text className="search-icon-box">
                <FiSearch size={16} />
              </InputGroup.Text>
              <Form.Control
                type="search"
                placeholder="Search jobs, roles, companies..."
                value={searchTerm}
                onChange={handleInputChange}
                className="search-input"
              />
              <Button type="submit" className="search-btn">Search</Button>
            </InputGroup>
          </Form>

          {/* Nav Links */}
          <Nav className="ms-auto align-items-center gap-1">
            <Nav.Link href="#" className="nav-link-custom">Browse Jobs</Nav.Link>
            <Nav.Link href="#" className="nav-link-custom">Companies</Nav.Link>
            <Nav.Link href="#" className="nav-link-custom position-relative">
              <FiBell size={18} />
              <Badge pill className="notif-badge">3</Badge>
            </Nav.Link>
            <Button className="post-job-btn ms-2">Post a Job</Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
