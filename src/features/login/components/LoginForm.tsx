import Button from "@/shared/components/button";
import useLogin from "../hooks/useLogin";
import InputField from "@/shared/components/input-field";

export default function LoginForm() {
  const { handleSubmit, errors, form, setForm } = useLogin();
  return (
    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl shadow-black/30 p-8 sm:p-10">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-white">Login</h1>
        <p className="mt-2 text-sm text-slate-300">
          Sign in to continue to your account
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <InputField
          id="email"
          label="Email Address"
          placeholder="john@example.com"
          value={form.email}
          onChange={(value) => setForm({ ...form, email: value })}
          error={errors.email}
          required
        />
        <InputField
          id="password"
          type="password"
          label="Password"
          placeholder="••••••••"
          value={form.password}
          onChange={(value) => setForm({ ...form, password: value })}
          error={errors.password}
          required
        />

        <Button>Sign in</Button>
      </form>
    </div>
  );
}
