import { useContext } from "react";
import { Button, Card, Container, Image } from "react-bootstrap";
import { Link, Navigate } from "react-router";
import { FiUser } from "react-icons/fi";
import AuthContext from "../contexts/AuthContext";

function Profile() {
  const { user, isLoggedIn, authReady } = useContext(AuthContext);

  if (!authReady) return null;
  if (!isLoggedIn || !user) return <Navigate to="/login" replace />;
  if (user.role === "admin") {
    return <Navigate to="/login" replace />;
  }
  
  return (
    <Container className="py-5">
      <Card className="mx-auto" style={{ maxWidth: "560px" }}>
        <Card.Body className="p-4">
          <div className="d-flex flex-column align-items-center text-center gap-3">
            {user.picture ? (
              <Image
                src={user.picture}
                alt={user.name || "Profile avatar"}
                roundedCircle
                width={128}
                height={128}
                className="object-fit-cover"
              />
            ) : (
              <span
                className="rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center"
                style={{ width: 128, height: 128 }}
                aria-label="Profile avatar"
              >
                <FiUser size={56} />
              </span>
            )}
            <h1 className="h3 mb-1">{user.name}</h1>
          </div>

          <dl className="row mt-4 mb-4">
            <dt className="col-4 text-body-secondary fw-normal">Email</dt>
            <dd className="col-8 text-end text-break">{user.email}</dd>
            <dt className="col-4 text-body-secondary fw-normal">Role</dt>
            <dd className="col-8 text-end text-capitalize">{user.role}</dd>
          </dl>

          <Button as={Link} to="/profile/edit" className="w-100">
            Edit profile
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Profile;
