import React, { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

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
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide characters" : "Show characters"}
            title={visible ? "Hide password" : "Show password"}
          >
            {visible ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        )}
      </div>
      {hint && !error && <span className="cf-field-hint">{hint}</span>}
      {error && (
        <span id={errorId} role="alert" className="field-error-text">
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
  className = "",
  wrapperClassName = "",
  children,
  ...rest
}) => {
  const autoId = useId();
  const selectId = id || autoId;
  const errorId = `${selectId}-error`;

  return (
    <div className={`form-group ${wrapperClassName}`.trim()}>
      {label && (
        <label htmlFor={selectId} className="form-label">
          {label}
        </label>
      )}
      <select
        id={selectId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errorId : undefined}
        className={`form-select cf-select-control ${error ? "is-invalid" : ""} ${className}`.trim()}
        {...rest}
      >
        {children}
      </select>
      {error && (
        <span id={errorId} role="alert" className="field-error-text">
          {error}
        </span>
      )}
    </div>
  );
};
