import React from "react";

export const Card = ({
  children,
  variant = "default",
  interactive = false,
  className = "",
  as: Component = "section",
  ariaLabel,
  ...rest
}) => {
  const variantClass =
    variant === "flush"
      ? "cf-surface-flush"
      : variant === "subtle"
      ? "cf-surface-subtle"
      : "cf-surface";

  return (
    <Component
      aria-label={ariaLabel}
      className={`${variantClass} ${interactive ? "cf-surface-interactive" : ""} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Component>
  );
};
