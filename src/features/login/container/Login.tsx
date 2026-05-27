import LoginForm from "../components/LoginForm";

export default function Login() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl shadow-black/30 p-8 sm:p-10">
      {/**Header */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-white">Login</h1>
        <p className="mt-2 text-sm text-slate-300">
          Sign in to continue to your account
        </p>
      </div>
      {/**Form */}
      <LoginForm />
    </div>
  );
}
