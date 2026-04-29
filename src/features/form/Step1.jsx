// features/form/Step1.jsx
// FIX #5: React.memo — prevents re-render when sibling steps change.
// onChange already uses (name, value) signature via InputField adapter.

import { memo } from "react";
import { InputField } from "../../shared/ui/FormElements";

function Step1({ formData, onChange, onNext, errors }) {
  return (
    <div className="step-body">
      <div className="step-header">
        <div className="step-icon-wrap">👤</div>
        <div>
          <h2 className="step-title">Personal Information</h2>
          <p className="step-subtitle">Tell us a bit about yourself</p>
        </div>
      </div>

      <div className="fields-grid fields-grid--2col">
        <InputField
          label="First Name"
          name="firstName"
          value={formData.firstName}
          onChange={onChange}
          placeholder="e.g. Aysel"
          error={errors.firstName}
          required
        />
        <InputField
          label="Last Name"
          name="lastName"
          value={formData.lastName}
          onChange={onChange}
          placeholder="e.g. Mammadova"
          error={errors.lastName}
          required
        />
      </div>

      <InputField
        label="Email Address"
        name="email"
        type="email"
        value={formData.email}
        onChange={onChange}
        placeholder="e.g. aysel@example.com"
        error={errors.email}
        required
      />

      <InputField
        label="Phone Number"
        name="phone"
        type="tel"
        value={formData.phone}
        onChange={onChange}
        placeholder="+994 50 000 00 00"
        error={errors.phone}
      />

      <div className="step-actions">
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

export default memo(Step1);