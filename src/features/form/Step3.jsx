// features/form/Step3.jsx
// FIX #1: Checkbox uses explicit onChange(name, checked) — consistent with
//         the (name, value) contract.  TextareaField/SelectField adapters
//         live in FormElements; Step3 just passes `onChange` directly.
// FIX #5: React.memo.

import { memo } from "react";
import { SelectField, TextareaField } from "../../shared/ui/FormElements";
import { COUNTRY_OPTIONS, LANGUAGE_OPTIONS } from "../../entities/formSchema";

function Step3({ formData, onChange, onNext, onBack, errors }) {
  // Checkbox needs special handling — FormElements doesn't cover it.
  const handleCheckbox = (e) => {
    onChange(e.target.name, e.target.checked);
  };

  return (
    <div className="step-body">
      <div className="step-header">
        <div className="step-icon-wrap">⚙️</div>
        <div>
          <h2 className="step-title">Preferences</h2>
          <p className="step-subtitle">Customize your experience</p>
        </div>
      </div>

      <div className="fields-grid fields-grid--2col">
        <SelectField
          label="Country"
          name="country"
          value={formData.country}
          onChange={onChange}
          options={COUNTRY_OPTIONS}
          error={errors.country}
          required
        />
        <SelectField
          label="Preferred Language"
          name="language"
          value={formData.language}
          onChange={onChange}
          options={LANGUAGE_OPTIONS}
          error={errors.language}
          required
        />
      </div>

      <TextareaField
        label="Short Bio"
        name="bio"
        value={formData.bio}
        onChange={onChange}
        placeholder="Tell us a little about yourself… (optional)"
        rows={4}
      />

      <label className="checkbox-row">
        <input
          type="checkbox"
          name="newsletter"
          checked={!!formData.newsletter}
          onChange={handleCheckbox}
          className="checkbox-input"
        />
        <span className="checkbox-custom" />
        <span className="checkbox-label">Subscribe to newsletter for updates & tips</span>
      </label>

      <div className="step-actions step-actions--split">
        <button type="button" className="btn btn-back" onClick={onBack}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Back
        </button>
        <button type="button" className="btn btn-next" onClick={onNext}>
          Preview
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

export default memo(Step3);