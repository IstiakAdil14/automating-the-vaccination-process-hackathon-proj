import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 prose dark:prose-invert">
      <h1>Terms of Use</h1>
      <p className="text-gray-500 text-sm">Last updated: January 2026</p>

      <h2>1. Acceptance</h2>
      <p>By using VaxEPI, you agree to these terms. If you do not agree, please do not use the platform.</p>

      <h2>2. Eligibility</h2>
      <p>You must be a citizen or resident of Bangladesh with a valid NID or birth registration to use this platform.</p>

      <h2>3. Accurate Information</h2>
      <p>You agree to provide accurate and truthful information. Providing false information may result in account suspension and legal consequences.</p>

      <h2>4. Prohibited Use</h2>
      <p>You may not use VaxEPI to submit fraudulent appointments, impersonate others, or attempt to access unauthorized data.</p>

      <h2>5. Service Availability</h2>
      <p>We strive for 99.9% uptime but do not guarantee uninterrupted service. Scheduled maintenance will be communicated in advance.</p>

      <h2>6. Limitation of Liability</h2>
      <p>VaxEPI is not liable for medical decisions made based on information provided on this platform. Always consult a qualified health professional.</p>

      <h2>7. Changes to Terms</h2>
      <p>We may update these terms. Continued use after changes constitutes acceptance.</p>

      <h2>8. Contact</h2>
      <p>Questions: support@vaxepi.gov.bd</p>
    </div>
  );
}
