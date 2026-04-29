import { useState, useCallback } from "react";

export function useFormSubmit(onSuccess) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const submit = useCallback(async (data) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // 🔥 BURANI API ilə əvəz edəcəksən
      await new Promise((r) => setTimeout(r, 1200));

      onSuccess?.(data);
    } catch (err) {
        console.error("Submit failed:", err);
        setSubmitError("Submission failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }, [onSuccess]);

  return { submit, isSubmitting, submitError };
}