// src/components/ui/Button.jsx
// Presentational (dumb) component — receives props, renders UI, no logic.

/**
 * @param {'primary'|'secondary'|'ghost'|'danger'} variant
 * @param {'sm'|'md'|'lg'} size
 * @param {boolean} disabled
 * @param {function} onClick
 * @param {React.ReactNode} children
 */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  onClick,
  children,
  className = "",
  ...rest
}) {
  const base =
    "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

  const variants = {
    primary: "bg-stone-900 text-white hover:bg-stone-700 focus-visible:ring-stone-900",
    secondary: "bg-stone-100 text-stone-900 hover:bg-stone-200 focus-visible:ring-stone-400",
    ghost: "bg-transparent text-stone-700 hover:bg-stone-100 focus-visible:ring-stone-300",
    danger: "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500",
  };

  const sizes = {
    sm: "text-xs px-3 py-1.5 gap-1",
    md: "text-sm px-4 py-2 gap-1.5",
    lg: "text-base px-5 py-2.5 gap-2",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${disabled ? "opacity-40 cursor-not-allowed" : ""} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}
