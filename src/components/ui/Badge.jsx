// src/components/ui/Badge.jsx
// Small label pill — presentational only.

/**
 * @param {'default'|'success'|'warning'|'danger'|'info'} variant
 */
export function Badge({ variant = "default", children, className = "" }) {
  const variants = {
    default: "bg-stone-100 text-stone-700",
    success: "bg-emerald-100 text-emerald-800",
    warning: "bg-amber-100 text-amber-800",
    danger: "bg-red-100 text-red-700",
    info: "bg-blue-100 text-blue-800",
  };

  return (
    <span
      className={`inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
