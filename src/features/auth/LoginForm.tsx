import Link from "next/link";

export default function LoginForm() {
  return (
    <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
      <h1 className="text-3xl font-bold text-center">
        Welcome Back
      </h1>

      <p className="mt-2 text-center text-gray-500">
        Sign in to Nova Insight
      </p>

      <div className="mt-8 space-y-4">
        <input
          type="email"
          placeholder="Email address"
          className="w-full rounded-lg border p-3"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full rounded-lg border p-3"
        />

        <div className="text-right">
          <Link
            href="#"
            className="text-sm text-blue-600 hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        <button className="w-full rounded-lg bg-blue-600 p-3 text-white hover:bg-blue-700">
          Sign In
        </button>

        <p className="text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-blue-600 hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}