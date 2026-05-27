import { useState, type FormEvent } from "react";
import type { LoginErrors, LoginForm } from "../types";

const useLogin = () => {
  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<LoginErrors>({});

  const validate = (): LoginErrors => {
    const newErrors: LoginErrors = {};

    if (!form.email) {
      newErrors.email = "Email is required";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    }

    return newErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    alert("Login successful");
    setErrors({});
  };

  return {
    handleSubmit,
    form,
    errors,
    setForm,
  };
};
export default useLogin;
