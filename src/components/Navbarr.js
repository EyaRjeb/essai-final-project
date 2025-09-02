import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../JS/userSlice/userSlice';
import NavDropdown from 'react-bootstrap/NavDropdown';

 

function Navbarr() {
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isDetailsPage = location.pathname.startsWith('/details/');
  const isColoredPage = ['/profil', '/register', '/login', '/panier'].includes(location.pathname);
  const isHomePage = location.pathname === '/';

  const handleLogout = () => {
    dispatch(logout());
    window.location.href = '/';
  };

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  return (
    <Navbar 
      expand="lg" 
      className={`navbar-custom ${scrolled ? 'navbar-scrolled' : ''} ${isDetailsPage ? 'navbar-details' : ''} ${isColoredPage ? 'navbar-colored' : ''} ${isHomePage ? 'navbar-home' : ''}`}
      fixed="top"
    >
      <Container fluid>
        <Navbar.Brand href="#">
          <img
            src="/logo.png"
            width="150"
            height="75"
            alt="Logo"
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
          >
            <Nav.Link>
              <Link to="/" style={{ textDecoration: "none", color: scrolled ? "black" : (isHomePage ? "white" : "#333") }}>
                Home
              </Link>
            </Nav.Link>
            <Nav.Link>
              <Link to="/reservations" style={{ textDecoration: "none", color: scrolled ? "black" : (isHomePage ? "white" : "#333") }}>
                Reservations
              </Link>
            </Nav.Link>
            <Nav.Link>
              <Link to="/subscriptions" style={{ textDecoration: "none", color: scrolled ? "black" : (isHomePage ? "white" : "#333") }}>
                Subscriptions
              </Link>
            </Nav.Link>
            <Nav.Link>
              <Link to="/about" style={{ textDecoration: "none", color: scrolled ? "black" : (isHomePage ? "white" : "#333") }}>
                About
              </Link>
            </Nav.Link>
            <Nav.Link>
              <Link to="/contact" style={{ textDecoration: "none", color: scrolled ? "black" : (isHomePage ? "white" : "#333") }}>
                Contact
              </Link>
            </Nav.Link>

            <NavDropdown title="Categories" id="quick-access-dropdown">
    <NavDropdown.Item as={Link} to="/rackets">Rackets</NavDropdown.Item>
    <NavDropdown.Item as={Link} to="/balls">Balls</NavDropdown.Item>
    <NavDropdown.Item as={Link} to="/bags">Bags</NavDropdown.Item>
    <NavDropdown.Item as={Link} to="/accessories">Accessories</NavDropdown.Item>
    <NavDropdown.Item as={Link} to="/shoes">Shoes</NavDropdown.Item>
    <NavDropdown.Item as={Link} to="/outfits">Outfits</NavDropdown.Item>
    <NavDropdown.Divider />
  </NavDropdown>

          </Nav>

          {/* Barre de recherche */}
          <Form className="d-flex me-3">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>
          <Nav className="ms-auto d-flex align-items-center" style={{ gap: "15px" }}>
            <Nav.Link as={Link} to="/panier" className="icon-link">
              <img
                src="/bag.png"
                alt="Panier"
                className="nav-icon"
              />
            </Nav.Link>

            {!user ? (
              <>
                <Nav.Link as={Link} to="/login" className="icon-link">
                  <img
                    src="/enter.png"
                    alt="Login"
                    className="nav-icon"
                  />
                </Nav.Link>

                <Nav.Link>
                  <Link to="/register" style={{ textDecoration: "none", color: scrolled ? "black" : (isHomePage ? "white" : "#333") }}>
                    Register
                  </Link>
                </Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link>
                  <Link to="/profil" style={{ textDecoration: "none", color: scrolled ? "black" : (isHomePage ? "white" : "#333") }}>
                    👤 {user?.name || user?.email || 'Profile'}
                  </Link>
                </Nav.Link>
                <Nav.Link>
                  <button 
                    onClick={handleLogout}
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      color: scrolled ? 'black' : (isHomePage ? 'white' : '#333'),
                      textDecoration: 'none',
                      cursor: 'pointer',
                      fontSize: '1rem',
                      padding: '0'
                    }}
                  >
                     Logout
                  </button>
                </Nav.Link>
              </>
            )}
          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Navbarr
