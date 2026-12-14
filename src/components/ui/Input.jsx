import React, { useId, useState } from "react";
import { ChevronDown, Eye, EyeOff } from "lucide-react";

export const Input = ({
  id,
  label,
  error = "",
  hint = "",
  icon: Icon = null,
  type = "text",
  showPasswordToggle = false,
  className = "",
  wrapperClassName = "",
  ...rest
}) => {
  const autoId = useId();
  const inputId = id || autoId;
  const errorId = `${inputId}-error`;
  const [visible, setVisible] = useState(false);

  const isPassword = type === "password";
  const resolvedType = isPassword && showPasswordToggle && visible ? "text" : type;

  return (
    <div className={`form-group ${wrapperClassName}`.trim()}>
      {label && (
        <label htmlFor={inputId} className="form-label">
          {label}
        </label>
      )}
      <div className="cf-input-wrap">
        {Icon && (
          <Icon size={15} className="cf-input-icon" aria-hidden="true" />
        )}
        <input
          id={inputId}
          type={resolvedType}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errorId : undefined}
          className={`form-input cf-input-control ${Icon ? "has-left-icon" : ""} ${
            isPassword && showPasswordToggle ? "has-right-btn" : ""
          } ${error ? "is-invalid" : ""} ${className}`.trim()}
          {...rest}
        />
        {isPassword && showPasswordToggle && (
          <button
            type="button"
            className="cf-input-eye-btn"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide characters" : "Show characters"}
            aria-pressed={visible}
            title={visible ? "Hide password" : "Show password"}
          >
            {visible ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}
          </button>
        )}
      </div>
      {hint && !error && <span className="cf-field-hint">{hint}</span>}
      {error && (
        <span id={errorId} className="field-error-text" role="alert">
          {error}
        </span>
      )}
    </div>
  );
};

export const Select = ({
  id,
  label,
  error = "",
  icon: Icon = null,
  size = "md",
  className = "",
  wrapperClassName = "",
  children,
  ...rest
}) => {
  const autoId = useId();
  const selectId = id || autoId;
  const errorId = `${selectId}-error`;
  const isSmall = size === "sm";

  const control = (
    <div className={`cf-select-wrap ${isSmall ? "is-sm" : ""} ${!label ? wrapperClassName : ""}`.trim()}>
      {Icon && (
        <Icon size={isSmall ? 13 : 15} className="cf-input-icon" aria-hidden="true" />
      )}
      <select
        id={selectId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errorId : undefined}
        className={`form-select cf-select-control ${Icon ? "has-left-icon" : ""} ${
          error ? "is-invalid" : ""
        } ${className}`.trim()}
        {...rest}
      >
        {children}
      </select>
      <ChevronDown
        size={isSmall ? 13 : 15}
        className="cf-select-chevron"
        aria-hidden="true"
      />
    </div>
  );

  if (!label && !error) {
    return control;
  }

  return (
    <div className={`form-group ${wrapperClassName}`.trim()}>
      {label && (
        <label htmlFor={selectId} className="form-label">
          {label}
        </label>
      )}
      {control}
      {error && (
        <span id={errorId} className="field-error-text" role="alert">
          {error}
        </span>
      )}
    </div>
  );
};
