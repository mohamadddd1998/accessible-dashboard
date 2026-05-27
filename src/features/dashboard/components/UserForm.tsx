import Alert from "@/shared/components/alert";
import useUserForm from "../hooks/useUserForm";
import InputField from "@/shared/components/input-field";
import Button from "@/shared/components/button";

export default function UserForm() {
  const { errors, handleSubmit, loading, submitError, success, setForm, form } =
    useUserForm();

  return (
    <div className="container mx-auto">
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl shadow-black/20"
      >
        <div className="mb-2">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Register User
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Fill in the details to create a new profile.
          </p>
        </div>

        {/* Name Input */}
        <InputField
          id="name"
          label="Full Name"
          placeholder="John Doe"
          value={form.name}
          onChange={(value) => setForm({ ...form, name: value })}
          error={errors.name}
          disabled={loading}
          required
        />
        <InputField
          id="email"
          label="Email Address"
          placeholder="john@example.com"
          value={form.email}
          onChange={(value) => setForm({ ...form, email: value })}
          error={errors.email}
          disabled={loading}
          required
        />

        {/* Status Messages */}
        {success && <Alert message={success} type="success" />}

        {submitError && <Alert message={submitError} type="error" />}

        <Button loading={loading} loadingText="Submitting...">
          Create User
        </Button>
      </form>
    </div>
  );
}
