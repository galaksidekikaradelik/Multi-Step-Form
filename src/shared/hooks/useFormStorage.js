// shared/hooks/useFormStorage.js
import { useState, useEffect } from "react";

const STORAGE_KEY = "multistep_form_data";

export function useFormStorage(initialState) {
  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...initialState, ...JSON.parse(saved) } : initialState;
    } catch {
      return initialState;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    } catch {
      // ignore
    }
  }, [formData]);

  const clearStorage = () => {
    localStorage.removeItem(STORAGE_KEY);
  };

  return [formData, setFormData, clearStorage];
}