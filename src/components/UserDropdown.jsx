import { useContext } from "react";
import { Dropdown } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";
import { Link } from "react-router";
import AuthContext from "../contexts/AuthContext";

function UserDropdown() {
    const { user, logout } = useContext(AuthContext);
    return (
        <Dropdown align="end">
            <Dropdown.Toggle
                variant="link"
                className="p-0 border-0 text-body shadow-none"
                id="user-dropdown"
            >
                {user?.picture ? (
                    <img
                        src={user.picture}
                        alt="Avatar"
                        width="30"
                        height="30"
                        className="rounded-circle object-fit-cover"
                    />
                ) : (
                    <FaUserCircle size={30} />
                )}
            </Dropdown.Toggle>

            <Dropdown.Menu>
                {user?.role === "admin" ? (
                    <>
                        <Dropdown.Item as={Link} to="/orchid-management">
                            Orchids Management
                        </Dropdown.Item>

                        <Dropdown.Divider />

                        <Dropdown.Item as="button" onClick={logout} className="text-danger">
                            Log out
                        </Dropdown.Item>
                    </>
                ) : user ? (
                    <>
                        <Dropdown.Item as={Link} to="/profile">
                            Profile
                        </Dropdown.Item>

                        <Dropdown.Item as={Link} to="/management-feedback">
                            Feedback Management
                        </Dropdown.Item>

                        <Dropdown.Divider />

                        <Dropdown.Item as="button" onClick={logout} className="text-danger">
                            Log out
                        </Dropdown.Item>
                    </>
                ) : (
                    <Dropdown.Item as={Link} to="/login">
                        Login
                    </Dropdown.Item>
                )}
            </Dropdown.Menu>
        </Dropdown>
    );
}

export default UserDropdown;
