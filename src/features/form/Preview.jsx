// features/form/Preview.jsx
// FIX #6: value?.toString().trim() guard — empty strings no longer slip
//         through as truthy via "value || '—'".
// FIX #5: React.memo.

import { memo } from "react";
import {
  COUNTRY_OPTIONS,
  LANGUAGE_OPTIONS,
  YEARS_OPTIONS,
  AVAILABILITY_OPTIONS,
} from "../../entities/formSchema";

function label(options, val) {
  return options.find((o) => o.value === val)?.label || val || null;
}

// FIX #6: proper empty-value guard
function displayValue(val) {
  return val?.toString().trim() ? val.toString().trim() : null;
}

function Section({ icon, title, step, onEditStep, children }) {
  return (
    <div className="preview-section">
      <div className="preview-section-header">
        <span className="preview-icon">{icon}</span>
        <h3 className="preview-section-title">{title}</h3>
        {onEditStep != null && step != null && (
          <button
            type="button"
            className="btn-edit-step"
            onClick={() => onEditStep(step)}
            aria-label={`Edit ${title}`}
          >
            ✏️ Edit
          </button>
        )}
      </div>
      <div className="preview-grid">{children}</div>
    </div>
  );
}

function Row({ label: lbl, value }) {
  const display = displayValue(value);
  return (
    <div className="preview-row">
      <span className="preview-row-label">{lbl}</span>
      <span className="preview-row-value">
        {display ?? <em className="empty-val">Not provided</em>}
      </span>
    </div>
  );
}

function Preview({
  formData,
  onBack,
  onSubmit,
  onEditStep,
  isSubmitting,
  submitError,
}) {
  const { role } = formData;
  const roleIcon  = role === "student" ? "🎓" : role === "professional" ? "💼" : "🚀";
  const roleLabel = role === "student" ? "Student" : role === "professional" ? "Professional" : "Freelancer";

  return (
    <div className="step-body">
      <div className="step-header">
        <div className="step-icon-wrap">✅</div>
        <div>
          <h2 className="step-title">Review & Submit</h2>
          <p className="step-subtitle">Check everything looks good before submitting</p>
        </div>
      </div>

      <div className="preview-card">
        <Section icon="👤" title="Personal Information" step={0} onEditStep={onEditStep}>
          <Row label="First Name" value={formData.firstName} />
          <Row label="Last Name"  value={formData.lastName}  />
          <Row label="Email"      value={formData.email}     />
          <Row label="Phone"      value={formData.phone}     />
        </Section>

        <Section icon={roleIcon} title={`Background — ${roleLabel}`} step={1} onEditStep={onEditStep}>
          {role === "student" && (
            <>
              <Row label="University"     value={formData.university}   />
              <Row label="Field of Study" value={formData.fieldOfStudy} />
            </>
          )}
          {role === "professional" && (
            <>
              <Row label="Company"    value={formData.companyName}                     />
              <Row label="Job Title"  value={formData.jobTitle}                        />
              <Row label="Experience" value={label(YEARS_OPTIONS, formData.yearsExp)}  />
            </>
          )}
          {role === "freelancer" && (
            <>
              <Row label="Specialty"    value={formData.specialty}                                />
              <Row label="Availability" value={label(AVAILABILITY_OPTIONS, formData.availability)} />
            </>
          )}
        </Section>

        <Section icon="⚙️" title="Preferences" step={2} onEditStep={onEditStep}>
          <Row label="Country"    value={label(COUNTRY_OPTIONS,  formData.country)}  />
          <Row label="Language"   value={label(LANGUAGE_OPTIONS, formData.language)} />
          <Row label="Newsletter" value={formData.newsletter ? "Yes, subscribed" : "No"} />
          {formData.bio?.trim() && (
            <div className="preview-bio">
              <span className="preview-row-label">Bio</span>
              <p className="preview-bio-text">{formData.bio}</p>
            </div>
          )}
        </Section>
      </div>

      {submitError && (
        <p className="submit-error" role="alert">
          ⚠️ {submitError}
        </p>
      )}

      <div className="step-actions step-actions--split">
        <button type="button" className="btn btn-back" onClick={onBack}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Back
        </button>
        <button
          type="button"
          className="btn btn-submit"
          onClick={onSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <><span className="spinner" /> Submitting…</>
          ) : (
            <>
              Submit Form
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 8l4.5 4.5L14 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default memo(Preview);