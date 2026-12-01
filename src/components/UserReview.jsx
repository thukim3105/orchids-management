import { Button, Form } from "react-bootstrap";
import { Formik } from "formik";
import * as Yup from "yup";
import { updateOrchid } from "../lib/apiOrchid";

const reviewSchema = Yup.object({
  rating: Yup.number().required("Rating is required").min(1).max(5),
  comment: Yup.string().required("Comment is required"),
});

function UserReview({ orchid, user, onSubmitted }) {
  return (
    <Formik
      initialValues={{ rating: "", comment: "" }}
      validationSchema={reviewSchema}
      onSubmit={async (values, { resetForm }) => {
        const feedback = {
          author: user.email,
          rating: Number(values.rating),
          comment: values.comment,
          date: new Date().toISOString(),
        };
        const updatedOrchid = {
          ...orchid,
          feedback: [...(orchid.feedback || []), feedback],
        };
        await updateOrchid(orchid.id, updatedOrchid);
        onSubmitted(updatedOrchid);
        resetForm();
      }}
    >
      {({ values, errors, touched, handleChange, handleSubmit }) => (
        <Form className="border rounded-3 p-3 mb-4" onSubmit={handleSubmit}>
          <h6 className="mb-3">Write a review</h6>
          <Form.Group className="mb-3">
            <Form.Label>Rating</Form.Label>
            <Form.Control
              name="rating"
              type="number"
              min="1"
              max="5"
              step="0.1"
              value={values.rating}
              onChange={handleChange}
              isInvalid={touched.rating && errors.rating}
            />
            <Form.Control.Feedback type="invalid">{errors.rating}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Comment</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="comment"
              value={values.comment}
              onChange={handleChange}
              isInvalid={touched.comment && errors.comment}
            />
            <Form.Control.Feedback type="invalid">{errors.comment}</Form.Control.Feedback>
          </Form.Group>
          <Button type="submit">Send Review</Button>
        </Form>
      )}
    </Formik>
  );
}

export default UserReview;
