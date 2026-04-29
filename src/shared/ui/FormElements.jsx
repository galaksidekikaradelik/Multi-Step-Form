// shared/ui/FormElements.jsx
// FIX #1: All field components now receive the (name, value) handler via
// an adapter wrapper — native events are never passed directly to the
// parent's custom-signature handler.  The adapter is defined inline so
// each component stays self-contained and reusable.

import React from "react";

// ─── InputField ────────────────────────────────────────────────────────────
export function InputField({
  label,
  name,
  type = "text",
  value,
  onChange,        // (name: string, value: string) => void
  onClearError,    // optional
  error,
  placeholder,
  required,
}) {
  const handleChange = (e) => onChange(e.target.name, e.target.value);

  return (
    <div className={`field-group ${error ? "has-error" : ""}`}>
      <label className="field-label" htmlFor={name}>
        {label}
        {required && <span className="required-star">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value || ""}
        onChange={handleChange}
        onBlur={() => onClearError?.(name)}
        placeholder={placeholder || ""}
        className={`field-input ${error ? "input-error" : ""}`}
        autoComplete="off"
      />
      {error && <span className="error-msg">{error}</span>}
    </div>
  );
}

// ─── SelectField ───────────────────────────────────────────────────────────
export function SelectField({
  label,
  name,
  value,
  onChange,        // (name: string, value: string) => void
  onClearError,
  options,
  error,
  required,
}) {
  const handleChange = (e) => {
    onChange(e.target.name, e.target.value);
    onClearError?.(name);
  };

  return (
    <div className={`field-group ${error ? "has-error" : ""}`}>
      <label className="field-label" htmlFor={name}>
        {label}
        {required && <span className="required-star">*</span>}
      </label>
      <select
        id={name}
        name={name}
        value={value || ""}
        onChange={handleChange}
        className={`field-select ${error ? "input-error" : ""}`}
      >
        <option value="">— Select —</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <span className="error-msg">{error}</span>}
    </div>
  );
}

// ─── TextareaField ─────────────────────────────────────────────────────────
export function TextareaField({
  label,
  name,
  value,
  onChange,        // (name: string, value: string) => void
  onClearError,
  error,
  placeholder,
  required,
  rows = 3,
}) {
  const handleChange = (e) => onChange(e.target.name, e.target.value);

  return (
    <div className={`field-group ${error ? "has-error" : ""}`}>
      <label className="field-label" htmlFor={name}>
        {label}
        {required && <span className="required-star">*</span>}
      </label>
      <textarea
        id={name}
        name={name}
        value={value || ""}
        onChange={handleChange}
        onBlur={() => onClearError?.(name)}
        placeholder={placeholder || ""}
        rows={rows}
        className={`field-textarea ${error ? "input-error" : ""}`}
      />
      {error && <span className="error-msg">{error}</span>}
    </div>
  );
}

// ─── RadioGroup ────────────────────────────────────────────────────────────
export function RadioGroup({ label, name, value, onChange, options, error, required }) {
  // RadioGroup still fires native events; Step2 wraps with its own adapter
  return (
    <div className={`field-group ${error ? "has-error" : ""}`}>
      <span className="field-label">
        {label}
        {required && <span className="required-star">*</span>}
      </span>
      <div className="radio-group">
        {options.map((opt) => (
          <label
            key={opt.value}
            className={`radio-card ${value === opt.value ? "radio-card--selected" : ""}`}
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={onChange}
              className="radio-hidden"
            />
            <span className="radio-icon">{opt.icon}</span>
            <span className="radio-label">{opt.label}</span>
            {opt.desc && <span className="radio-desc">{opt.desc}</span>}
          </label>
        ))}
      </div>
      {error && <span className="error-msg">{error}</span>}
    </div>
  );
}

// ─── StepIndicator ─────────────────────────────────────────────────────────
export function StepIndicator({ steps, currentStep }) {
  return (
    <div className="step-indicator">
      {steps.map((step, i) => {
        const state = i < currentStep ? "done" : i === currentStep ? "active" : "upcoming";
        return (
          <React.Fragment key={i}>
            <div className={`step-node step-node--${state}`}>
              <div className="step-circle">
                {state === "done" ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M2 7L6 11L12 3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <span>{i + 1}</span>
                )}
              </div>
              <span className="step-label">{step}</span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`step-connector ${state === "done" ? "step-connector--done" : ""}`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}