export const STEP1_RULES = {
  firstName: { required: true, message: "First name is required", minLength: 2 },
  lastName: { required: true, message: "Last name is required", minLength: 2 },
  email: {
    required: true,
    message: "Email is required",
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    patternMessage: "Enter a valid email address",
  },
};

export const STEP2_RULES = (role) => ({
  role: { required: true, message: "Please select a role" },
  ...(role === "student" && {
    university: { required: true, message: "University name is required" },
    fieldOfStudy: { required: true, message: "Field of study is required" },
  }),
  ...(role === "professional" && {
    companyName: { required: true, message: "Company name is required" },
    jobTitle: { required: true, message: "Job title is required" },
    yearsExp: { required: true, message: "Please select years of experience" },
  }),
  ...(role === "freelancer" && {
    specialty: { required: true, message: "Specialty is required" },
    availability: { required: true, message: "Please select your availability" },
  }),
});

export const STEP3_RULES = {
  country: { required: true, message: "Country is required" },
  language: { required: true, message: "Preferred language is required" },
};