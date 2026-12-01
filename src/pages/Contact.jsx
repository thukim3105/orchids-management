import { useFormik } from "formik";
import * as Yup from "yup";
import { Button, Container, Form } from "react-bootstrap";

function Contact() {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      inquiryType: 0,
      message: "",
      agree: false,
    },
    onSubmit: (values) => {
      alert(JSON.stringify(values));
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("Name is required.")
        .min(2, "Name must be 2 characters or more"),
      email: Yup.string().required("Email is required.").email("Please enter a valid email address."),
      phone: Yup.number()
        .integer()
        .typeError("Please enter a valid phone number."),
      inquiryType: Yup.number()
        .integer()
        .typeError("Please select an inquiry."),
      message: Yup.string()
        .required("Message is required.")
        .min(10, "Must be 10 characters or more"),
      agree: Yup.boolean().oneOf(
        [true],
        "The terms and conditions must be accepted.",
      ),
    }),
  });

  return (
    <Container>
      <Form onSubmit={formik.handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control
            {...formik.getFieldProps("name")}
            isInvalid={!!formik.errors.name}
          />
          <Form.Control.Feedback type="invalid">
            {formik.errors.name}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            {...formik.getFieldProps("email")}
            isInvalid={!!formik.errors.email}
          />
          <Form.Control.Feedback type="invalid">
            {formik.errors.email}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Phone</Form.Label>
          <Form.Control
            type="tel"
            {...formik.getFieldProps("phone")}
            isInvalid={!!formik.errors.phone}
          />
          <Form.Control.Feedback type="invalid">
            {formik.errors.phone}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>What is your inquiry about?</Form.Label>
          <Form.Select
            {...formik.getFieldProps("inquiryType")}
            isInvalid={!!formik.errors.inquiryType}
          >
            <option value={0}>Please select</option>
            <option value={1}>Product availability and pricing</option>
            <option value={2}>Order and delivery</option>
            <option value={3}>Care and maintenance</option>
            <option value={4}>Payment</option>
            <option value={5}>Returns and refunds</option>
            <option value={6}>Other</option>
          </Form.Select>
          <Form.Control.Feedback type="invalid">
            {formik.errors.inquiryType}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Message</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            {...formik.getFieldProps("message")}
            isInvalid={!!formik.errors.message}
          />
          <Form.Control.Feedback type="invalid">
            {formik.errors.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Check
          className="mb-3"
          type="checkbox"
          {...formik.getFieldProps({ name: "agree", type: "checkbox" })}
          label="Agree to terms and conditions."
          isInvalid={!!formik.errors.agree}
          feedback={formik.errors.agree}
          feedbackType="invalid"
        />

        <Button type="submit">Send</Button>
      </Form>
    </Container>
  );
}

export default Contact;
