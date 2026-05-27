import { useState, type ChangeEvent, type FormEvent } from "react";

interface LoginForm {
  email: string;
  password: string;
}

type LoginErrors = Partial<LoginForm>;

export default function LoginPage() {
  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<LoginErrors>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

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
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl shadow-black/30 p-8 sm:p-10">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-white">Login</h1>
        <p className="mt-2 text-sm text-slate-300">
          Sign in to continue to your account
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-slate-200"
          >
            Email address
          </label>
          <input
            autoFocus
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={[
              "w-full rounded-xl border bg-slate-900/70 px-4 py-3 text-white",
              "placeholder:text-slate-500 outline-none transition",
              "focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500",
              errors.email
                ? "border-red-500/80"
                : "border-white/10 hover:border-white/20",
            ].join(" ")}
            placeholder="you@example.com"
          />

          {errors.email && (
            <p
              id="email-error"
              aria-live="polite"
              className="mt-2 text-sm text-red-400"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-sm font-medium text-slate-200"
          >
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
            className={[
              "w-full rounded-xl border bg-slate-900/70 px-4 py-3 text-white",
              "placeholder:text-slate-500 outline-none transition",
              "focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500",
              errors.password
                ? "border-red-500/80"
                : "border-white/10 hover:border-white/20",
            ].join(" ")}
            placeholder="••••••••"
          />

          {errors.password && (
            <p
              id="password-error"
              aria-live="polite"
              className="mt-2 text-sm text-red-400"
            >
              {errors.password}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500 hover:shadow-indigo-500/40 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-900"
        >
          Sign in
        </button>
      </form>
    </div>
  );
}
