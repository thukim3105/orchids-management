import { useContext } from "react";
import { Button, Badge, Modal } from "react-bootstrap";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import { FiStar, FiThumbsUp } from "react-icons/fi";
import ThemeContext from "../contexts/ThemeContext";

const flowerColors = {
  pink: "#ec4899",
  yellow: "#facc15",
  purple: "#a855f7",
  white: "#f8fafc",
  red: "#ef4444",
  blue: "#3b82f6",
};

function RatingStars({ rating }) {
  const value = Number(rating);
  const fullStars = Math.floor(value);
  const hasHalfStar = value - fullStars >= 0.25;

  return (
    <span className="d-inline-flex align-items-center gap-1 text-warning" aria-label={`Rating ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, index) => {
        if (index < fullStars) return <FaStar key={index} size={17} />;
        if (index === fullStars && hasHalfStar) return <FaStarHalfAlt key={index} size={17} />;
        return <FiStar key={index} size={18} />;
      })}
      <span className="text-body ms-1">{rating}</span>
    </span>
  );
}

function OrchidModal({ orchid, show, handleShow }) {
  const { theme } = useContext(ThemeContext)
  return (
    <>
      <Modal show={show} onHide={handleShow} data-bs-theme={theme}>
        <Modal.Header closeButton />
        <Modal.Body>
          <img
            src={orchid.image}
            alt={orchid.name}
            className="img-fluid w-100 mb-3"
            style={{ aspectRatio: "16 / 9", objectFit: "cover" }}
          />
          <Modal.Title className="mb-3">{orchid.name}</Modal.Title>
          <div className="d-flex flex-wrap gap-2 mb-3">
            {orchid.isSpecial && <Badge bg="primary">Special</Badge>}
            {orchid.isNatural && <Badge bg="success">Natural</Badge>}
          </div>
          <hr />
          <h5>Orchid Information</h5>
          <dl className="row">
            <dt>Color</dt>
            <dd>
              <span className="rounded-circle border d-inline-block" style={{ width: 18, height: 18, backgroundColor: flowerColors[orchid.color]}} aria-label={`${orchid.color} color`} />
            </dd>
            <dt>Origin</dt>
            <dd>{orchid.origin}</dd>
            <dt>Category</dt>
            <dd>{orchid.category}</dd>
          </dl>
          <hr />
          <h5>Community</h5>
          <div className="d-flex flex-column gap-3">
            <div className="d-flex justify-content-between align-items-center">
              <span className="text-body-secondary">Rating</span>
              <RatingStars rating={orchid.rating} />
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <span className="text-body-secondary">Likes</span>
              <span className="d-inline-flex align-items-center gap-2">
                <FiThumbsUp className="text-primary" size={18} />
                <span>{orchid.numberOfLike}</span>
              </span>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleShow}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default OrchidModal;
