import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 prose dark:prose-invert">
      <h1>Privacy Policy</h1>
      <p className="text-gray-500 text-sm">Last updated: January 2026</p>

      <h2>1. Data We Collect</h2>
      <p>We collect your NID, phone number, date of birth, vaccination records, and appointment history to provide vaccination management services.</p>

      <h2>2. How We Use Your Data</h2>
      <p>Your data is used to manage appointments, generate digital vaccine cards, send reminders, and report to the Ministry of Health & Family Welfare as required by law.</p>

      <h2>3. Data Sharing</h2>
      <p>We share data only with authorized health authorities and vaccination centers. We do not sell your data to third parties.</p>

      <h2>4. Data Retention</h2>
      <p>Vaccination records are retained for a minimum of 10 years as required by national health regulations. You may request deletion of non-essential data.</p>

      <h2>5. Your Rights</h2>
      <p>You have the right to access, correct, and request deletion of your personal data. Contact us at support@vaxepi.gov.bd.</p>

      <h2>6. Security</h2>
      <p>We use industry-standard encryption, RBAC, and audit logging to protect your data.</p>

      <h2>7. Contact</h2>
      <p>For privacy concerns: support@vaxepi.gov.bd or call 16789.</p>
    </div>
  );
}
