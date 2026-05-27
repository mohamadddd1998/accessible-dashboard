import { useState } from "react";

type FormData = {
  name: string;
  email: string;
};

type Errors = {
  name?: string;
  email?: string;
};

const useUserForm = () => {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
  });

  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [submitError, setSubmitError] = useState("");

  const validate = () => {
    const newErrors: Errors = {};
    if (!form.name) newErrors.name = "Name is required";
    if (!form.email) newErrors.email = "Email is required";
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess("");
    setSubmitError("");

    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setSuccess("User created successfully!");
      setForm({ name: "", email: "" });
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return { errors, loading, success, submitError, handleSubmit, setForm, form };
};
export default useUserForm;
