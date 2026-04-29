// shared/hooks/useValidation.js — eyni qalır, FormPage-dən call olunur
import { useState, useCallback } from "react";

export function useValidation() {
  const [errors, setErrors] = useState({});

  const validate = useCallback((rules, data) => {
    const newErrors = {};
    for (const [field, rule] of Object.entries(rules)) {
      const value = data[field];
      if (rule.required && (!value || value.toString().trim() === "")) {
        newErrors[field] = rule.message || `${field} is required`;
      } else if (rule.pattern && value && !rule.pattern.test(value)) {
        newErrors[field] = rule.patternMessage || `${field} is invalid`;
      } else if (rule.minLength && value && value.length < rule.minLength) {
        newErrors[field] = `Must be at least ${rule.minLength} characters`;
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, []);

  const clearErrors = useCallback(() => setErrors({}), []);

  const clearFieldError = useCallback((field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev; // ←불필요한 re-render yoxdur
      const updated = { ...prev };
      delete updated[field];
      return updated;
    });
  }, []);

  return { errors, validate, clearErrors, clearFieldError };
}