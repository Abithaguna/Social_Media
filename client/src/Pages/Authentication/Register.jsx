import React, { useState } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { TextField, Button } from "@mui/material";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { registerUser } from "../../state/Auth/authActions";
import { useNavigate } from "react-router-dom";

const initialValues = {
  fname: "",
  lname: "",
  email: "",
  password: "",
  gender: "",
};
const validationSchema = Yup.object({
  fname: Yup.string().required("First name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [gender, setGender] = useState("");

  function handleSubmit(values, { setSubmitting }) {
    values.gender = gender;

    dispatch(registerUser({ data: values }))
      .then((res) => {
        console.log("register success", res);
        navigate("/login");
      })
      .catch((err) => {
        console.error("register failed", err);
      })
      .finally(() => {
        setSubmitting(false);
      });
  }

  function handleChange(event) {
    setGender(event.target.value);
  }

  return (
    <>
      <Formik
        onSubmit={handleSubmit}
        validationSchema={validationSchema}
        initialValues={initialValues}
      >
        <Form className="space-y-5">
          <div className="space-y-5">
            <div>
              <Field
                as={TextField}
                name="fname"
                placeholder="First Name"
                type="text"
                variant="outlined"
                fullWidth
              />
              <ErrorMessage
                name="fname"
                component="div"
                className="text-red-500"
              />
            </div>

            <div>
              <Field
                as={TextField}
                name="lastName"
                placeholder="Last Name"
                type="text"
                variant="outlined"
                fullWidth
              />

              <ErrorMessage
                name="lastName"
                component={"div"}
                className="text-red-500"
              />
            </div>

            <div>
              <Field
                as={TextField}
                name="email"
                placeholder="Email"
                type="email"
                variant="outlined"
                fullWidth
              />

              <ErrorMessage
                name="email"
                component={"div"}
                className="text-red-500"
              />
            </div>

            <div>
              <Field
                as={TextField}
                name="password"
                placeholder="Password"
                type="password"
                variant="outlined"
                fullWidth
              />

              <ErrorMessage
                name="password"
                component={"div"}
                className="text-red-500"
              />
            </div>
          </div>
          <Button
            sx={{ padding: ".8rem 0rem" }}
            fullWidth
            type="submit"
            variant="contained"
            color="primary"
          >
            Register
          </Button>
        </Form>
      </Formik>

      <div className="flex gap-2 items-center justify-center pt-5">
        <p className="m-0">Already have account?</p>
        <p
          className="m-0 text-blue-600 cursor-pointer hover:underline"
          onClick={() => navigate("/login")}
        >
          Login
        </p>
      </div>
    </>
  );
}

export default Register;
