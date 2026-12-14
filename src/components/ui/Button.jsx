import React from "react";

export const Button = ({
  children,
  variant = "secondary",
  size = "md",
  fullWidth = false,
  loading = false,
  className = "",
  disabled = false,
  type = "button",
  ...rest
}) => {
  const variantClass =
    variant === "primary"
      ? "btn-primary"
      : variant === "ghost"
      ? "btn-ghost"
      : variant === "danger"
      ? "btn-danger"
      : "btn-secondary";

  const sizeClass =
    size === "sm"
      ? "cf-btn-sm"
      : size === "lg"
      ? "cf-btn-lg"
      : size === "icon"
      ? "cf-btn-icon"
      : "";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`${variantClass} ${sizeClass} ${fullWidth ? "cf-btn-full" : ""} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
};
