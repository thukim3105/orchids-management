import { Container, Nav, Navbar, NavLink } from "react-bootstrap";
import { Link } from "react-router";

import { FiMoon, FiSun } from "react-icons/fi";
import { useContext } from "react";
import ThemeContext from "../contexts/ThemeContext";
import logo from "../assets/logo.png";
import UserDropdown from "./UserDropdown";

function MyNavbar() {
    const { theme, changeMode } = useContext(ThemeContext);
    return (
        <Navbar data-bs-theme={theme} bg="body" sticky="top" expand="lg" className="border-bottom py-3">
            <Container>
                <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2 fw-semibold text-primary fs-3">
                    <img src={logo} alt="Orchid Garden" width="44" height="44" className="object-fit-contain" />
                    Orchid Garden
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="main-navigation" />
                <Navbar.Collapse id="main-navigation">
                    <Nav className="mx-auto align-items-lg-center gap-lg-3">
                        <NavLink as={Link} to="/" className="fw-semibold">Home</NavLink>
                        <NavLink as={Link} to="/naturals">Natural</NavLink>
                        <NavLink as={Link} to="/special">Special</NavLink>
                        <NavLink as={Link} to="/about">About</NavLink>
                        <NavLink as={Link} to="/contact">Contact</NavLink>
                    </Nav>
                    <div className="d-flex align-items-center justify-content-center gap-3 mt-3 mt-lg-0">
                        <button
                            type="button"
                            className="btn btn-link text-primary p-0"
                            onClick={changeMode}
                            aria-label="Toggle theme"
                        >
                            {theme === "light" ? <FiMoon size={24} /> : <FiSun size={24} />}
                        </button>
                        <UserDropdown />
                    </div>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default MyNavbar;
