import { useState, useEffect, useCallback, useRef } from "react";
import { StepIndicator } from "../shared/ui/FormElements";
import { useFormStorage } from "../shared/hooks/useFormStorage";
import { useValidation } from "../shared/hooks/useValidation";
import { INITIAL_FORM_DATA, STEP_LABELS } from "../entities/formSchema";
import { STEP1_RULES, STEP2_RULES, STEP3_RULES } from "../entities/validation";
import ErrorBoundary from "../shared/components/ErrorBoundary";
import Step1 from "../features/form/Step1";
import Step2 from "../features/form/Step2";
import Step3 from "../features/form/Step3";
import Preview from "../features/form/Preview";

const LAST_STEP = STEP_LABELS.length - 1;

const STEP_RULES = [STEP1_RULES, STEP2_RULES, STEP3_RULES];

function getRules(step, role) {
  const entry = STEP_RULES[step];
  if (!entry) return null;
  return typeof entry === "function" ? entry(role) : entry;
}

export default function FormPage() {
  const [formData, setFormData, clearStorage] =
    useFormStorage(INITIAL_FORM_DATA);

  const [currentStep, setCurrentStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [saveFlash, setSaveFlash] = useState(false);

  const { errors, validate, clearErrors, clearFieldError } =
    useValidation();

  const formRef = useRef(formData);

  useEffect(() => {
    formRef.current = formData;
  }, [formData]);

  /* CHANGE */
  const handleChange = useCallback(
    (name, value) => {
      setFormData((prev) => ({ ...prev, [name]: value }));
      clearFieldError(name);
      setSaveFlash(true);
    },
    [setFormData, clearFieldError]
  );

  /* AUTO SAVE */
  useEffect(() => {
    if (!saveFlash) return;

    const id = setTimeout(() => setSaveFlash(false), 1200);
    return () => clearTimeout(id);
  }, [saveFlash]);

  /* VALIDATION */
  const canAdvance = useCallback(
    (step, data) => {
      const rules = getRules(step, data.role);

      if (!rules) {
        clearErrors();
        return true;
      }

      const isValid = validate(rules, data);

      if (isValid) clearErrors();

      return isValid;
    },
    [validate, clearErrors]
  );

  /* NEXT */
  const handleNext = useCallback(() => {
    setCurrentStep((prev) => {
      if (canAdvance(prev, formRef.current)) {
        return Math.min(prev + 1, LAST_STEP);
      }
      return prev;
    });
  }, [canAdvance]);

  /* BACK */
  const handleBack = useCallback(() => {
    clearErrors();
    setCurrentStep((s) => Math.max(s - 1, 0));
  }, [clearErrors]);

  /* EDIT */
  const handleEditStep = useCallback(
    (step) => {
      clearErrors();
      setCurrentStep(step);
    },
    [clearErrors]
  );

  /* ENTER KEY SAFE REF */
  const handleNextRef = useRef(handleNext);

  useEffect(() => {
    handleNextRef.current = handleNext;
  }, [handleNext]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== "Enter") return;

      const tag = e.target.tagName.toLowerCase();
      if (tag === "textarea" || tag === "button") return;

      e.preventDefault();
      handleNextRef.current();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  /* SUBMIT */
  const handleSubmit = useCallback(async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await new Promise((r) => setTimeout(r, 1200));
      clearStorage();
      setSubmitted(true);
    } catch (err) {
      setSubmitError("Submission failed. Please try again.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  }, [clearStorage]);

  /* RESET */
  const handleReset = useCallback(() => {
    setFormData(INITIAL_FORM_DATA);
    clearStorage();
    clearErrors();
    setCurrentStep(0);
    setSubmitted(false);
    setSubmitError(null);
  }, [setFormData, clearStorage, clearErrors]);

  /* RENDER STEP */
  const renderStep = useCallback(() => {
    const commonProps = {
      formData,
      onChange: handleChange,
      errors,
    };

    switch (currentStep) {
      case 0:
        return <Step1 {...commonProps} onNext={handleNext} />;

      case 1:
        return (
          <Step2
            {...commonProps}
            setFormData={setFormData}
            onNext={handleNext}
            onBack={handleBack}
          />
        );

      case 2:
        return (
          <Step3
            {...commonProps}
            onNext={handleNext}
            onBack={handleBack}
          />
        );

      case 3:
        return (
          <Preview
            formData={formData}
            onBack={handleBack}
            onSubmit={handleSubmit}
            onEditStep={handleEditStep}
            isSubmitting={isSubmitting}
            submitError={submitError}
          />
        );

      default:
        return null;
    }
  }, [
    currentStep,
    formData,
    errors,
    handleChange,
    handleNext,
    handleBack,
    handleSubmit,
    handleEditStep,
    setFormData,
    isSubmitting,
    submitError,
  ]);

  /* SUCCESS */
  if (submitted) {
    return (
      <div className="success-screen">
        <div className="success-card">
          <div>🎉</div>
          <h2>Form Submitted!</h2>
          <p>
            Thanks, <strong>{formData.firstName}</strong>!
          </p>
          <button className="succes-btn" onClick={handleReset}>Start Over</button>
        </div>
      </div>
    );
  }

  /* UI */
  return (
    <ErrorBoundary onReset={handleReset}>
      <div className="form-page">
        <header>
          <h1>MultiForm</h1>
          <p>Smart multi-step registration</p>
        </header>

        <StepIndicator
          steps={STEP_LABELS}
          currentStep={currentStep}
        />

        <div className="form-body">{renderStep()}</div>

        <button className="footer-btn" onClick={handleReset}>Reset</button>
      </div>
    </ErrorBoundary>
  );
}