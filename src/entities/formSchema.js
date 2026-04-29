export const INITIAL_FORM_DATA = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  role: "",         
  university: "",
  fieldOfStudy: "",
  companyName: "",
  jobTitle: "",
  yearsExp: "",
  specialty: "",
  availability: "",
  country: "",
  language: "",
  bio: "",
  newsletter: false,
};

export const ROLE_OPTIONS = [
  { value: "student", label: "Student", icon: "🎓", desc: "Currently in university" },
  { value: "professional", label: "Professional", icon: "💼", desc: "Employed full-time" },
  { value: "freelancer", label: "Freelancer", icon: "🚀", desc: "Independent contractor" },
];

export const COUNTRY_OPTIONS = [
  { value: "az", label: "Azerbaijan" },
  { value: "tr", label: "Turkey" },
  { value: "us", label: "United States" },
  { value: "gb", label: "United Kingdom" },
  { value: "de", label: "Germany" },
  { value: "fr", label: "France" },
  { value: "ru", label: "Russia" },
  { value: "other", label: "Other" },
];

export const LANGUAGE_OPTIONS = [
  { value: "az", label: "Azerbaijani" },
  { value: "en", label: "English" },
  { value: "tr", label: "Turkish" },
  { value: "ru", label: "Russian" },
  { value: "de", label: "German" },
  { value: "fr", label: "French" },
];

export const YEARS_OPTIONS = [
  { value: "0-1", label: "Less than 1 year" },
  { value: "1-3", label: "1 – 3 years" },
  { value: "3-5", label: "3 – 5 years" },
  { value: "5-10", label: "5 – 10 years" },
  { value: "10+", label: "10+ years" },
];

export const AVAILABILITY_OPTIONS = [
  { value: "full-time", label: "Full-time" },
  { value: "part-time", label: "Part-time" },
  { value: "weekends", label: "Weekends only" },
  { value: "flexible", label: "Flexible" },
];

export const STEP_LABELS = ["Personal Info", "Background", "Preferences", "Preview"];

