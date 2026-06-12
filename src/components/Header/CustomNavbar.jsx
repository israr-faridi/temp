import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Btn from '../Common/Btn';
import { NavLink } from 'react-router-dom';
import Logo from '../../assets/react.svg'
import { useState } from 'react';

const CustomNavbar = ({ onOpenModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [showServices, setShowServices] = useState(false);
  const [showGenre, setShowGenre] = useState(false);

  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand as={NavLink} to="/"><img src={Logo} alt="Logo" /></Navbar.Brand>
        <Navbar.Toggle aria-controls="offcanvasNavbar-expand-lg" />

        <Navbar.Offcanvas
          id="offcanvasNavbar-expand-lg"
          aria-labelledby="offcanvasNavbarLabel-expand-lg"
          placement="end"
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title id="offcanvasNavbarLabel-expand-lg">
              <img src={Logo} alt="Logo" style={{ maxWidth: '120px' }} />
            </Offcanvas.Title>
          </Offcanvas.Header>

          <Offcanvas.Body>
            <Nav>
              <Nav.Link as={NavLink} to="/">Home</Nav.Link>
              <Nav.Link as={NavLink} to="/about">About</Nav.Link>

              <NavDropdown
                title="Services"
                id="services-dropdown"
                 show={showServices}
                 onMouseEnter={() => setShowServices(true)}
                onMouseLeave={() => setShowServices(false)}
                onClick={() => setShowServices(!showServices)} // Toggle on click for mobile
              >
                <NavDropdown.Item as={NavLink} to="/ebook-cover-design">eBook Cover Design</NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/ebook-editing">eBook Editing</NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/ebook-writing">eBook Writing</NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/ebook-publishing">eBook Publishing</NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/ebook-marketing">eBook Marketing</NavDropdown.Item>
              </NavDropdown>

              <NavDropdown
                title="Genre"
                id="genre-dropdown"
                show={showGenre}
                onMouseEnter={() => setShowGenre(true)}
                onMouseLeave={() => setShowGenre(false)}
                onClick={() => setShowGenre(!showGenre)} // Toggle on click for mobile

              >
                <NavDropdown.Item as={NavLink} to="/autobiography">Autobiography</NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/business-book">Business Book</NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/childrens-book">Children’s Book</NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/fiction">Fiction</NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/mystery-book">Mystery Book</NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/non-fiction">Non Fiction</NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/novel">Novel</NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/self-help">Self Help</NavDropdown.Item>
              </NavDropdown>

              <Nav.Link as={NavLink} to="/contact">Contact Us</Nav.Link>
            </Nav>

            {/* --- 1. MOBILE BUTTON --- */}
            {/* d-lg-none hides this button on desktop. mt-3 adds spacing below the links */}
            <div className="d-lg-none mt-3">
              <Btn text={"Get A Quote"} name={'primary'} onClick={onOpenModal} />
            </div>

          </Offcanvas.Body>
        </Navbar.Offcanvas>

        {/* --- 2. DESKTOP BUTTON --- */}
        {/* d-none hides it by default, d-lg-block displays it only on desktop (lg screens +) */}
        <div className="d-none d-lg-block">
          <Btn text={"Get A Quote"} name={'primary'} onClick={onOpenModal} />
        </div>

      </Container>
    </Navbar>
  )
}

export default CustomNavbar;