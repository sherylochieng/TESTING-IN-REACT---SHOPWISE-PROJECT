// src/components/features/SignupForm.jsx
// Signup form with 4 fields and full validation.
// Same patterns as LoginForm — controlled inputs, single state object,
// universal handleChange, validation via formUtils.

import { useState } from "react";
import { validateSignupForm } from "../../utils/formUtils";
import { Button } from "../ui/Button";

export function SignupForm({ onSwitchToLogin }) {
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: null }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateSignupForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center py-8" data-testid="signup-success">
        <p className="text-2xl mb-2">🎉</p>
        <p className="font-semibold text-stone-900">Account created!</p>
        <p className="text-sm text-stone-400 mt-1">Welcome to Shopwise, {values.name}.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Signup form">
      <h2 className="text-xl font-bold text-stone-900 mb-6">Create account</h2>

      {/* Name */}
      <div className="mb-4">
        <label htmlFor="signup-name" className="block text-sm font-medium text-stone-700 mb-1">
          Full name
        </label>
        <input
          id="signup-name"
          type="text"
          name="name"
          value={values.name}
          onChange={handleChange}
          placeholder="Sheryl Wanjiku"
          className={`w-full px-4 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-300 ${
            errors.name ? "border-red-400" : "border-stone-200"
          }`}
        />
        {errors.name && (
          <p className="text-xs text-red-500 mt-1" role="alert">{errors.name}</p>
        )}
      </div>

      {/* Email */}
      <div className="mb-4">
        <label htmlFor="signup-email" className="block text-sm font-medium text-stone-700 mb-1">
          Email
        </label>
        <input
          id="signup-email"
          type="email"
          name="email"
          value={values.email}
          onChange={handleChange}
          placeholder="you@example.com"
          className={`w-full px-4 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-300 ${
            errors.email ? "border-red-400" : "border-stone-200"
          }`}
        />
        {errors.email && (
          <p className="text-xs text-red-500 mt-1" role="alert">{errors.email}</p>
        )}
      </div>

      {/* Password */}
      <div className="mb-4">
        <label htmlFor="signup-password" className="block text-sm font-medium text-stone-700 mb-1">
          Password
        </label>
        <input
          id="signup-password"
          type="password"
          name="password"
          value={values.password}
          onChange={handleChange}
          placeholder="Min. 10 characters"
          className={`w-full px-4 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-300 ${
            errors.password ? "border-red-400" : "border-stone-200"
          }`}
        />
        {errors.password && (
          <p className="text-xs text-red-500 mt-1" role="alert">{errors.password}</p>
        )}
      </div>

      {/* Confirm password */}
      <div className="mb-6">
        <label htmlFor="signup-confirm" className="block text-sm font-medium text-stone-700 mb-1">
          Confirm password
        </label>
        <input
          id="signup-confirm"
          type="password"
          name="confirmPassword"
          value={values.confirmPassword}
          onChange={handleChange}
          placeholder="Repeat your password"
          className={`w-full px-4 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-300 ${
            errors.confirmPassword ? "border-red-400" : "border-stone-200"
          }`}
        />
        {errors.confirmPassword && (
          <p className="text-xs text-red-500 mt-1" role="alert">{errors.confirmPassword}</p>
        )}
      </div>

      <Button variant="primary" size="lg" className="w-full">
        Create account
      </Button>

      {onSwitchToLogin && (
        <p className="text-sm text-center text-stone-400 mt-4">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="text-stone-700 underline hover:text-stone-900"
          >
            Log in
          </button>
        </p>
      )}
    </form>
  );
}