import { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router";
import { Button, Card, Col, Image, Row } from "react-bootstrap";
import { Form } from "react-bootstrap";
import { Formik } from "formik";
import * as Yup from "yup";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import { FiStar } from "react-icons/fi";
import AuthContext from "../contexts/AuthContext";
import { getAll, getId, updateOrchid } from "../lib/apiOrchid";

const getFeedbacks = (orchid) => orchid.feedback ?? [];

function RatingStars({ rating }) {
  const value = Number(rating) || 0;
  const fullStars = Math.floor(value);
  const hasHalfStar = value - fullStars >= 0.25;

  return (
    <span className="text-warning" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => {
        if (index < fullStars) return <FaStar key={index} className="me-1" />;
        if (index === fullStars && hasHalfStar) {
          return <FaStarHalfAlt key={index} className="me-1" />;
        }
        return <FiStar key={index} className="me-1" />;
      })}
    </span>
  );
}

function FeedbackManagement() {
  const { user, isLoggedIn, authReady } = useContext(AuthContext);
  const [feedbacks, setFeedbacks] = useState([]);
  const [editingFeedback, setEditingFeedback] = useState(null);

  useEffect(() => {
    if (!user?.email) return;

    const fetchFeedbacks = async () => {
      try {
        const { data } = await getAll();
        const myFeedbacks = [];

        data.forEach((orchid) => {
          orchid.feedback?.forEach((feedback, index) => {
            if (feedback.author?.toLowerCase() === user.email.toLowerCase()) {
              myFeedbacks.push({
                ...feedback,
                orchidId: orchid.id,
                orchidName: orchid.name,
                orchidImage: orchid.image,
                feedbackIndex: index,
              });
            }
          });
        });

        setFeedbacks(myFeedbacks);
      } catch (error) {
        console.error(error);
      }
    };

    fetchFeedbacks();
  }, [user]);

  if (!authReady) return null;
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  if (user.role === "admin") {
    return <Navigate to="/login" replace />;
  }

  const feedbackSchema = Yup.object({
    rating: Yup.number().required().min(0).max(5),
    comment: Yup.string().required(),
  });

  const updateFeedback = async (values) => {
    const { data: orchid } = await getId(editingFeedback.orchidId);
    const updatedFeedbacks = getFeedbacks(orchid).map((item, index) =>
      index === editingFeedback.feedbackIndex
        ? { ...item, rating: Number(values.rating), comment: values.comment }
        : item,
    );

    await updateOrchid(editingFeedback.orchidId, {
      ...orchid,
      feedback: updatedFeedbacks,
    });

    setFeedbacks((current) => current.map((item) =>
      item === editingFeedback
        ? { ...item, rating: Number(values.rating), comment: values.comment }
        : item,
    ));
    setEditingFeedback(null);
  };

  const deleteFeedback = async (feedback) => {
    try {
      const { data: orchid } = await getId(feedback.orchidId);
      const updatedFeedbacks = getFeedbacks(orchid).filter(
        (_, index) => index !== feedback.feedbackIndex,
      );
      await updateOrchid(feedback.orchidId, {
        ...orchid,
        feedback: updatedFeedbacks,
      });
      setFeedbacks((current) => current.filter((item) => item !== feedback));
    } catch (error) {
      console.error("Unable to delete feedback", error);
    }
  };

  return (
    <main className="container py-5">
      <h2 className="mb-4">Feedback Management</h2>
      {feedbacks.length === 0 ? (
        <p className="text-body-secondary">You have not submitted any feedback yet.</p>
      ) : (
        <Row className="g-4">
          {feedbacks.map((feedback, index) => (
            <Col key={`${feedback.orchidId}-${feedback.feedbackIndex}-${index}`} xs={12}>
              <Card className="shadow-sm border-0">
                <Card.Body>
                  <Row className="g-3 align-items-center">
                    <Col xs={12} md={3} lg={2}>
                      <Image
                        src={feedback.orchidImage}
                        alt={feedback.orchidName}
                        rounded
                        fluid
                        style={{ height: 150, width: "100%", objectFit: "cover" }}
                      />
                    </Col>
                    <Col>
                      <div className="d-flex justify-content-between align-items-start gap-3">
                        <div>
                          <h5 className="mb-2">{feedback.orchidName}</h5>
                          <RatingStars rating={feedback.rating} />
                        </div>
                        <small className="text-body-secondary text-nowrap">
                          {new Date(feedback.date).toLocaleDateString()}
                        </small>
                      </div>
                      <p className="mt-3 mb-3">{feedback.comment}</p>
                      <div className="d-flex gap-2">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => setEditingFeedback(feedback)}
                        >
                          Edit
                        </Button>
                        <Button variant="outline-danger" size="sm" onClick={() => deleteFeedback(feedback)}>
                          Delete
                        </Button>
                      </div>
                    </Col>
                  </Row>
                  {editingFeedback === feedback && (
                    <Formik
                      initialValues={{ rating: feedback.rating, comment: feedback.comment }}
                      validationSchema={feedbackSchema}
                      onSubmit={updateFeedback}
                    >
                      {({ values, handleChange, handleSubmit }) => (
                        <Form className="border-top mt-4 pt-3" onSubmit={handleSubmit}>
                          <Row className="g-3 align-items-end w-100">
                            <Col className="col" style={{ flex: "0 0 20%" }}>
                              <Form.Label>Rating</Form.Label>
                              <Form.Control
                                name="rating"
                                type="text"
                                value={values.rating}
                                onChange={handleChange}
                              />
                            </Col>
                            <Col className="col" style={{ flex: "0 0 55%" }}>
                              <Form.Label>Comment</Form.Label>
                              <Form.Control
                                name="comment"
                                value={values.comment}
                                onChange={handleChange}
                              />
                            </Col>
                            <Col className="col d-flex flex-row flex-nowrap gap-2" style={{ flex: "0 0 25%" }}>
                              <Button type="submit" size="sm">Save</Button>
                              <Button
                                type="button"
                                variant="secondary"
                                size="sm"
                                onClick={() => setEditingFeedback(null)}
                              >
                                Cancel
                              </Button>
                            </Col>
                          </Row>
                        </Form>
                      )}
                    </Formik>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </main>
  );
}

export default FeedbackManagement;
