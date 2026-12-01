import { useContext } from "react";
import { Button, Card, Container, Form } from "react-bootstrap";
import { Link, Navigate, useNavigate } from "react-router";
import { useFormik } from "formik";
import * as Yup from "yup";
import AuthContext from "../contexts/AuthContext";
import { updateUser } from "../lib/apiUser";

function ProfileEdit() {
  const { user, isLoggedIn, updateCurrentUser, authReady } = useContext(AuthContext);
  const navigate = useNavigate();
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: { name: user?.name || "", picture: user?.picture || "", password: "" },
    validationSchema: Yup.object({
      name: Yup.string().trim(),
      picture: Yup.string().url("Enter a valid image URL.").nullable(),
      password: Yup.string().min(6, "Password must be at least 6 characters."),
    }),
    onSubmit: async (values) => {
      try {
        const updatedUser = await updateUser(user.id, {
          ...user,
          name: values.name || user.name,
          picture: values.picture || user.picture,
          ...(values.password ? { password: values.password } : {}),
        });
        updateCurrentUser(updatedUser);
        navigate("/profile");
      } catch (updateError) {
        console.error(updateError);
      }
    },
  });

    if (!authReady) return null;
  if (!isLoggedIn || !user) return <Navigate to="/login" replace />;
  if (user.role === "admin") {
    return <Navigate to="/login" replace />;
  }

  return (
    <Container className="py-5">
      <Card className="mx-auto" style={{ maxWidth: "560px" }}>
        <Card.Body className="p-4">
          <h1 className="h3 mb-4">Edit profile</h1>
          <Form onSubmit={formik.handleSubmit}>
            <Form.Group className="mb-3" controlId="profileName">
              <Form.Label>Name</Form.Label>
              <Form.Control {...formik.getFieldProps("name")} isInvalid={formik.touched.name && !!formik.errors.name} />
              <Form.Control.Feedback type="invalid">{formik.errors.name}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="profilePicture">
              <Form.Label>Profile picture URL</Form.Label>
              <Form.Control type="url" {...formik.getFieldProps("picture")} isInvalid={formik.touched.picture && !!formik.errors.picture} />
              <Form.Control.Feedback type="invalid">{formik.errors.picture}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-4" controlId="profilePassword">
              <Form.Label>New password</Form.Label>
              <Form.Control type="password" {...formik.getFieldProps("password")} isInvalid={formik.touched.password && !!formik.errors.password} />
              <Form.Control.Feedback type="invalid">{formik.errors.password}</Form.Control.Feedback>
            </Form.Group>

            <div className="d-flex gap-2">
              <Button as={Link} to="/profile" variant="outline-secondary" className="w-50">Cancel</Button>
              <Button type="submit" className="w-50">Save changes</Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default ProfileEdit;
