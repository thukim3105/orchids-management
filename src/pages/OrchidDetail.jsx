import { useParams } from "react-router";
import { Badge, Col, Container, Row } from "react-bootstrap";
import { useContext, useEffect, useState } from "react";
import { getId } from "../lib/apiOrchid";
import FeedbackCard from "../components/FeedbackCard";
import UserReview from "../components/UserReview";
import AuthContext from "../contexts/AuthContext";
import { FiThumbsUp } from "react-icons/fi";
import { FaStar } from "react-icons/fa";

const flowerColors = {
  pink: "#ec4899",
  yellow: "#facc15",
  purple: "#a855f7",
  white: "#f8fafc",
  red: "#ef4444",
  blue: "#3b82f6",
};

function OrchidDetail() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [orchid, setOrchid] = useState({});

  useEffect(() => {
    const fetchOrchid = async () => {
      try {
        const res = await getId(id);
        setOrchid(res.data);
      }
      catch (error) {
        console.log((error));
      }
    }
    fetchOrchid();
  }, [id]);

  const hasReviewed = user && orchid.feedback?.some(
    (feedback) => feedback.author === user.email,
  );
  const canReview = user && user.role !== "admin" && !hasReviewed;

  return (
    <div className="p-3 p-md-4 bg-body text-body">
      <Container className="py-4">
        <Row className="justify-content-center gy-4 gx-lg-5 align-items-start">
          <Col lg={5}>
            <img
              src={orchid.image}
              alt={orchid.name}
              className="img-fluid rounded w-100"
              style={{ aspectRatio: "16 / 9", objectFit: "cover" }}
            />
          </Col>
          <Col lg={5}>
            <h2 className="mb-3">{orchid.name}</h2>
            <div className="d-flex flex-wrap gap-2 mb-4">
              {orchid.isNatural && (
                <Badge bg="success">Natural</Badge>
              )}
              {orchid.isSpecial && (
                <Badge bg="special">Special</Badge>
              )}
              {!orchid.isNatural && !orchid.isSpecial && (
                <Badge bg="special" className="invisible" aria-hidden="true">
                  Special
                </Badge>
              )}
            </div>
            <div className="d-flex flex-column gap-3">
              <div className="d-flex align-items-center gap-2">
                <strong>Color:</strong>
                <span
                  className="rounded-circle border d-inline-block"
                  style={{ width: 18, height: 18, backgroundColor: flowerColors[orchid.color] || orchid.color }}
                  aria-label={`${orchid.color} color`}
                />
              </div>
              <div><strong>Origin:</strong> {orchid.origin}</div>
              <div><strong>Category:</strong> {orchid.category}</div>
            </div>
          </Col>
        </Row>

        {/* Reviews */}
        <div className="py-4 mt-4 mx-auto" style={{ width: "1060px", maxWidth: "100%" }}>
          <h5 className="fw-bold mb-3">
            Reviews ({orchid.feedback?.length || 0})
          </h5>


          {/* Average Rating & Total Likes */}
          <div className="row mb-3 pb-3 border-bottom border-opacity-25">
            <div className="col-6 text-center">
              <h3 className="fw-bold mb-1">
                <FaStar className="text-warning me-2" size={20} />
                {orchid.rating}
              </h3>

              <small className="text-body-secondary">
                Average Rating
              </small>
            </div>

            <div className="col-6 text-center">
              <h3 className="fw-bold mb-1">
                <FiThumbsUp className="text-primary me-2" size={20} />
                {orchid.numberOfLike}
              </h3>

              <small className="text-body-secondary">
                Total Likes
              </small>
            </div>
          </div>
          {canReview && (
            <UserReview
              orchid={orchid}
              user={user}
              onSubmitted={setOrchid}
            />
          )}
          {/* Feedback Cards */}
          <div className="d-flex flex-column gap-3">
            {orchid.feedback?.map((item, index) => (
              <FeedbackCard key={index} review={item} />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

export default OrchidDetail;
