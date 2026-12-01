import { useContext, useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { Formik } from "formik";
import * as Yup from "yup";
import AuthContext from "../contexts/AuthContext";
import { getId, updateOrchidAdmin } from "../lib/apiOrchid";

const orchidSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  image: Yup.string().url("Enter a valid image URL").required("Image is required"),
  color: Yup.string().required("Color is required"),
  origin: Yup.string().required("Origin is required"),
  category: Yup.string().required("Category is required"),
});

function EditOrchid() {
  const { user, authReady } = useContext(AuthContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState(null);

  useEffect(() => {
    getId(id).then(({ data }) => {
      setInitialValues({
        name: data.name,
        isSpecial: data.isSpecial,
        isNatural: data.isNatural,
        image: data.image,
        color: data.color,
        origin: data.origin,
        category: data.category,
      });
    });
  }, [id]);

  if (!authReady) return null;
  if (user?.role !== "admin") return <Navigate to="/" replace />;
  if (!initialValues) return null;

  return (
    <main className="container py-5">
      <Card className="mx-auto" style={{ maxWidth: 720 }}>
        <Card.Body>
          <h2 className="mb-4">Edit Orchid</h2>
          <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={orchidSchema}
            onSubmit={async (values) => {
              await updateOrchidAdmin(id, values);
              navigate("/orchid-management");
            }}
          >
            {({ values, errors, touched, handleChange, handleSubmit }) => (
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    isInvalid={touched.name && errors.name}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.name}
                  </Form.Control.Feedback>
                </Form.Group>

                <Row className="mb-3">
                  <Col>
                    <Form.Check
                      type="switch"
                      label="Special"
                      name="isSpecial"
                      checked={values.isSpecial}
                      onChange={handleChange}
                    />
                  </Col>
                  <Col>
                    <Form.Check
                      type="switch"
                      label="Natural"
                      name="isNatural"
                      checked={values.isNatural}
                      onChange={handleChange}
                    />
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Image URL</Form.Label>
                  <Form.Control
                    name="image"
                    value={values.image}
                    onChange={handleChange}
                    isInvalid={touched.image && errors.image}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.image}
                  </Form.Control.Feedback>
                </Form.Group>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Color</Form.Label>
                      <Form.Select
                        name="color"
                        value={values.color}
                        onChange={handleChange}
                        isInvalid={touched.color && errors.color}
                      >
                        <option value="">Select color</option>
                        <option value="pink">Pink</option>
                        <option value="purple">Purple</option>
                        <option value="yellow">Yellow</option>
                        <option value="white">White</option>
                        <option value="red">Red</option>
                        <option value="blue">Blue</option>
                      </Form.Select>
                      <Form.Control.Feedback type="invalid">
                        {errors.color}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Origin</Form.Label>
                      <Form.Control
                        name="origin"
                        value={values.origin}
                        onChange={handleChange}
                        isInvalid={touched.origin && errors.origin}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.origin}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-4">
                  <Form.Label>Category</Form.Label>
                  <Form.Control
                    name="category"
                    value={values.category}
                    onChange={handleChange}
                    isInvalid={touched.category && errors.category}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.category}
                  </Form.Control.Feedback>
                </Form.Group>

                <div className="d-flex gap-2">
                  <Button type="submit">Save Changes</Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => navigate("/orchid-management")}
                  >
                    Cancel
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </Card.Body>
      </Card>
    </main>
  );
}

export default EditOrchid;
