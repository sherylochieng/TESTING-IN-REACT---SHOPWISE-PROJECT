// src/utils/formUtils.js
// Pure validation functions — no React, no JSX.
// These are perfect for unit testing: input goes in, true/false comes out.

/**
 * Validates an email address.
 * Must contain @ and a domain with a dot.
 * @param {string} email
 * @returns {string|null} error message or null if valid
 */
export function validateEmail(email) {
  if (!email.trim()) return "Email is required";
  const hasAt = email.includes("@");
  const hasDomain = email.includes(".");
  if (!hasAt || !hasDomain) return "Enter a valid email address";
  return null;
}

/**
 * Validates a password.
 * Must be at least 10 characters.
 * @param {string} password
 * @returns {string|null} error message or null if valid
 */
export function validatePassword(password) {
  if (!password) return "Password is required";
  if (password.length < 10) return "Password must be at least 10 characters";
  return null;
}

/**
 * Validates a name field.
 * Must not be empty.
 * @param {string} name
 * @returns {string|null} error message or null if valid
 */
export function validateName(name) {
  if (!name.trim()) return "Name is required";
  if (name.trim().length < 2) return "Name must be at least 2 characters";
  return null;
}

/**
 * Validates that confirm password matches password.
 * @param {string} password
 * @param {string} confirmPassword
 * @returns {string|null} error message or null if valid
 */
export function validateConfirmPassword(password, confirmPassword) {
  if (!confirmPassword) return "Please confirm your password";
  if (password !== confirmPassword) return "Passwords do not match";
  return null;
}

/**
 * Validates the entire login form.
 * @param {{ email: string, password: string }} values
 * @returns {{ email?: string, password?: string }} errors object
 */
export function validateLoginForm(values) {
  const errors = {};
  const emailError = validateEmail(values.email);
  const passwordError = validatePassword(values.password);
  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;
  return errors;
}

/**
 * Validates the entire signup form.
 * @param {{ name: string, email: string, password: string, confirmPassword: string }} values
 * @returns {Object} errors object
 */
export function validateSignupForm(values) {
  const errors = {};
  const nameError = validateName(values.name);
  const emailError = validateEmail(values.email);
  const passwordError = validatePassword(values.password);
  const confirmError = validateConfirmPassword(values.password, values.confirmPassword);
  if (nameError) errors.name = nameError;
  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;
  if (confirmError) errors.confirmPassword = confirmError;
  return errors;
}