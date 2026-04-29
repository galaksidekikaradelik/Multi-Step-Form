import { useState, useCallback } from "react";

export function useFormStepper(maxStep) {
  const [currentStep, setCurrentStep] = useState(0);

  const next = useCallback((canAdvance) => {
    setCurrentStep((prev) => {
      if (canAdvance(prev)) {
        return Math.min(prev + 1, maxStep);
      }
      return prev;
    });
  }, [maxStep]);

  const back = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  }, []);

  const goTo = useCallback((step) => {
    setCurrentStep(step);
  }, []);

  return { currentStep, next, back, goTo };
}