import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useState } from "react";
import "../styles/register.css";

const schema = yup.object().shape({
  fullName: yup
    .string()
    .required("Full Name is required")
    .min(3, "Minimum 3 characters"),

  email: yup
    .string()
    .required("Email is required")
    .email("Invalid email format"),

  password: yup
    .string()
    .required("Password is required")
    .min(8, "Minimum 8 characters")
    .matches(/\d/, "Must include at least 1 number"),

  confirmPassword: yup
    .string()
    .required("Confirm Password is required")
    .oneOf([yup.ref("password")], "Passwords must match"),

  terms: yup
    .boolean()
    .oneOf([true], "You must accept the terms")
});

function RegisterForm() {
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => {
    console.log(data);
    setSuccess(true);
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit(onSubmit)} className="form-card">
        <h2>Create Account</h2>

        <div className="form-group">
          <input
            type="text"
            placeholder="Full Name"
            {...register("fullName")}
          />
          <p className="error">{errors.fullName?.message}</p>
        </div>

        <div className="form-group">
          <input
            type="email"
            placeholder="Email"
            {...register("email")}
          />
          <p className="error">{errors.email?.message}</p>
        </div>

        <div className="form-group">
          <input
            type="password"
            placeholder="Password"
            {...register("password")}
          />
          <p className="error">{errors.password?.message}</p>
        </div>

        <div className="form-group">
          <input
            type="password"
            placeholder="Confirm Password"
            {...register("confirmPassword")}
          />
          <p className="error">{errors.confirmPassword?.message}</p>
        </div>

        <div className="checkbox-group">
          <input type="checkbox" {...register("terms")} />
          <label>I accept Terms & Conditions</label>
        </div>
        <p className="error">{errors.terms?.message}</p>

        <button type="submit">Register</button>

        {success && (
          <p className="success">Registration Successful!</p>
        )}
      </form>
    </div>
  );
}

export default RegisterForm;