import { GoogleLogin } from "@react-oauth/google";
import { useFormik } from "formik";
import { jwtDecode } from "jwt-decode";
import { useContext, useState } from "react";
import { Alert, Button, Card, Container, Form } from "react-bootstrap";
import { useNavigate } from "react-router";
import * as Yup from "yup";
import AuthContext from "../contexts/AuthContext";
import { createUser, getUserByEmail } from "../lib/apiUser";

function Login() {
  const [loginError, setLoginError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const completeLogin = (user) => {
    login(user);
    navigate("/");
  };

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: Yup.object({
      email: Yup.string().email("Enter a valid email.").required("Email is required."),
      password: Yup.string().required("Password is required."),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setLoginError("");

      try {
        const users = await getUserByEmail(values.email);
        const user = users.find((item) => item.password === values.password);

        if (!user) {
          return setLoginError("Email or password is incorrect.");
        }

        completeLogin(user);
      } catch {
        setLoginError("Unable to log in. Please try again.");
      } finally {
        setSubmitting(false);
      }
    },
  });

  const handleGoogleLogin = async (credentialResponse) => {
    setLoginError("");

    try {
      const googleUser = jwtDecode(credentialResponse.credential);
      let user;

      try {
        const users = await getUserByEmail(googleUser.email);
        user = users[0];
      } catch (error) {
        if (error.response?.status !== 404) {
          throw error;
        }
      }

      if (!user) {
        user = await createUser({
          name: googleUser.name,
          nickname: googleUser.given_name || googleUser.name,
          email: googleUser.email,
          password: null,
          googleSub: googleUser.sub,
          picture: googleUser.picture,
          role: "member",
        });
      }

      completeLogin(user);
    } catch {
      setLoginError("Google login failed. Please try again.");
    }
  };

  return (
    <Container className="py-5">
      <Card className="mx-auto" style={{ maxWidth: "448px" }}>
        <Card.Body className="p-4">
          <h2 className="mb-4">Login</h2>
          {loginError && <Alert variant="danger">{loginError}</Alert>}

          <Form onSubmit={formik.handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                {...formik.getFieldProps("email")}
                isInvalid={formik.touched.email && !!formik.errors.email}
              />
              <Form.Control.Feedback type="invalid">
                {formik.errors.email}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                {...formik.getFieldProps("password")}
                isInvalid={formik.touched.password && !!formik.errors.password}
              />
              <Form.Control.Feedback type="invalid">
                {formik.errors.password}
              </Form.Control.Feedback>
            </Form.Group>

            <Button className="w-100" type="submit" disabled={formik.isSubmitting}>
              Login
            </Button>
          </Form>

          <div className="text-center my-3">or</div>
          <div className="w-100">
            <GoogleLogin
              onSuccess={handleGoogleLogin}
              onError={() => setLoginError("Google login failed. Please try again.")}
              text="signin_with"
              width="400"
            />
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Login;
