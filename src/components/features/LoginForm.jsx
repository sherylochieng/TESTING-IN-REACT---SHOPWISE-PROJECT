// src/components/features/LoginForm.jsx
// Controlled form component with validation.
// All validation logic lives in formUtils.js — this component only handles UI.

import { useState } from "react";
import { validateLoginForm } from "../../utils/formUtils";
import { Button } from "../ui/Button";

export function LoginForm({ onSwitchToSignup }) {
  // Single state object for all field values — the pattern you already know
  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  // Stores validation error messages per field
  const [errors, setErrors] = useState({});

  // Tracks whether the form was submitted successfully
  const [submitted, setSubmitted] = useState(false);

  // Universal change handler using computed property syntax
  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear the error for this field as the user types
    setErrors((prev) => ({ ...prev, [name]: null }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Run all validation — returns an errors object
    const validationErrors = validateLoginForm(values);

    // If there are any errors, show them and stop
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // No errors — form is valid
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center py-8" data-testid="login-success">
        <p className="text-2xl mb-2">👋</p>
        <p className="font-semibold text-stone-900">Welcome back!</p>
        <p className="text-sm text-stone-400 mt-1">You have logged in successfully.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Login form">
      <h2 className="text-xl font-bold text-stone-900 mb-6">Log in</h2>

      {/* Email field */}
      <div className="mb-4">
        <label
          htmlFor="login-email"
          className="block text-sm font-medium text-stone-700 mb-1"
        >
          Email
        </label>
        <input
          id="login-email"
          type="email"
          name="email"
          value={values.email}
          onChange={handleChange}
          placeholder="you@example.com"
          aria-describedby={errors.email ? "login-email-error" : undefined}
          className={`w-full px-4 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-300 ${
            errors.email ? "border-red-400" : "border-stone-200"
          }`}
        />
        {errors.email && (
          <p id="login-email-error" className="text-xs text-red-500 mt-1" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      {/* Password field */}
      <div className="mb-6">
        <label
          htmlFor="login-password"
          className="block text-sm font-medium text-stone-700 mb-1"
        >
          Password
        </label>
        <input
          id="login-password"
          type="password"
          name="password"
          value={values.password}
          onChange={handleChange}
          placeholder="Min. 10 characters"
          aria-describedby={errors.password ? "login-password-error" : undefined}
          className={`w-full px-4 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-300 ${
            errors.password ? "border-red-400" : "border-stone-200"
          }`}
        />
        {errors.password && (
          <p id="login-password-error" className="text-xs text-red-500 mt-1" role="alert">
            {errors.password}
          </p>
        )}
      </div>

      <Button variant="primary" size="lg" className="w-full">
        Login
      </Button>

      {onSwitchToSignup && (
        <p className="text-sm text-center text-stone-400 mt-4">
          No account?{" "}
          <button
            type="button"
            onClick={onSwitchToSignup}
            className="text-stone-700 underline hover:text-stone-900"
          >
            Sign up
          </button>
        </p>
      )}
    </form>
  );
}