export const LINKS = {
  patientWeb:
    process.env.NEXT_PUBLIC_PATIENT_WEB_URL ?? "https://app.claritylabs.example",
  techWeb:
    process.env.NEXT_PUBLIC_TECH_WEB_URL ?? "https://tech.claritylabs.example",
  iosApp:
    process.env.NEXT_PUBLIC_IOS_APP_URL ?? "#download-app",
  androidApp:
    process.env.NEXT_PUBLIC_ANDROID_APP_URL ?? "#download-app",
  supportEmail: "support@claritylabs.example",
  privacyUrl: "#security",
  termsUrl: "#terms",
} as const;
