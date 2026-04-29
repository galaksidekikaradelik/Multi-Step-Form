// features/form/Step2.jsx
// FIX #2: Role change now performs a single batched setFormData call
//         instead of 7 individual onChange("field", "") calls.
//         setFormData is passed from FormPage alongside onChange.
// FIX #5: React.memo to prevent unnecessary re-renders.

import { memo } from "react";
import { InputField, SelectField, RadioGroup } from "../../shared/ui/FormElements";
import { ROLE_OPTIONS, YEARS_OPTIONS, AVAILABILITY_OPTIONS } from "../../entities/formSchema";

const ROLE_CLEAR_FIELDS = {
  university: "",
  fieldOfStudy: "",
  companyName: "",
  jobTitle: "",
  yearsExp: "",
  specialty: "",
  availability: "",
};

function Step2({ formData, onChange, setFormData, onNext, onBack, errors }) {
  const { role } = formData;

  // FIX #1: RadioGroup fires native events; adapt here.
  // FIX #2: Role change → single batched update.
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "role") {
      // Single state update clears all role-specific fields atomically.
      setFormData((prev) => ({
        ...prev,
        role: value,
        ...ROLE_CLEAR_FIELDS,
      }));
      return;
    }

    onChange(name, value);
  };

  return (
    <div className="step-body">
      <div className="step-header">
        <div className="step-icon-wrap">🗂️</div>
        <div>
          <h2 className="step-title">Your Background</h2>
          <p className="step-subtitle">Fields will adapt based on your role</p>
        </div>
      </div>

      <RadioGroup
        label="I am a…"
        name="role"
        value={formData.role}
        onChange={handleChange}
        options={ROLE_OPTIONS}
        error={errors.role}
        required
      />

      {role === "student" && (
        <div className="conditional-fields conditional-fields--in">
          <div className="conditional-badge conditional-badge--student">🎓 Student Details</div>
          <InputField
            label="University / College"
            name="university"
            value={formData.university}
            onChange={onChange}
            placeholder="e.g. Baku State University"
            error={errors.university}
            required
          />
          <InputField
            label="Field of Study"
            name="fieldOfStudy"
            value={formData.fieldOfStudy}
            onChange={onChange}
            placeholder="e.g. Computer Science"
            error={errors.fieldOfStudy}
            required
          />
        </div>
      )}

      {role === "professional" && (
        <div className="conditional-fields conditional-fields--in">
          <div className="conditional-badge conditional-badge--professional">💼 Professional Details</div>
          <InputField
            label="Company Name"
            name="companyName"
            value={formData.companyName}
            onChange={onChange}
            placeholder="e.g. SOCAR, Microsoft…"
            error={errors.companyName}
            required
          />
          <div className="fields-grid fields-grid--2col">
            <InputField
              label="Job Title"
              name="jobTitle"
              value={formData.jobTitle}
              onChange={onChange}
              placeholder="e.g. Product Manager"
              error={errors.jobTitle}
              required
            />
            <SelectField
              label="Years of Experience"
              name="yearsExp"
              value={formData.yearsExp}
              onChange={onChange}
              options={YEARS_OPTIONS}
              error={errors.yearsExp}
              required
            />
          </div>
        </div>
      )}

      {role === "freelancer" && (
        <div className="conditional-fields conditional-fields--in">
          <div className="conditional-badge conditional-badge--freelancer">🚀 Freelancer Details</div>
          <InputField
            label="Specialty / Niche"
            name="specialty"
            value={formData.specialty}
            onChange={onChange}
            placeholder="e.g. UI/UX Design, Full-Stack Dev…"
            error={errors.specialty}
            required
          />
          <SelectField
            label="Availability"
            name="availability"
            value={formData.availability}
            onChange={onChange}
            options={AVAILABILITY_OPTIONS}
            error={errors.availability}
            required
          />
        </div>
      )}

      <div className="step-actions step-actions--split">
        <button type="button" className="btn btn-back" onClick={onBack}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Back
        </button>
        <button type="button" className="btn btn-next" onClick={onNext}>
          Continue
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

export default memo(Step2);