import { Container } from "react-bootstrap";
import { Link } from "react-router";

function NotFound() {
  return (
    <Container
      className="d-flex flex-column align-items-center justify-content-center text-center"
      style={{ minHeight: "calc(100vh - 56px)" }}
    >
      <h1>Not Found</h1>
      <Link to="/" className="text-reset text-decoration-none">
        Back to Home
      </Link>
    </Container>
  );
}

export default NotFound;
