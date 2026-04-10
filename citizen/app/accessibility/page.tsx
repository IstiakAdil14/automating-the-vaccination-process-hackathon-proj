import type { Metadata } from "next";

export const metadata: Metadata = { title: "Accessibility Statement" };

export default function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 prose dark:prose-invert">
      <h1>Accessibility Statement</h1>
      <p className="text-gray-500 text-sm">Last updated: January 2026</p>

      <p>VaxEPI is committed to ensuring digital accessibility for people with disabilities. We continually improve the user experience for everyone and apply relevant accessibility standards.</p>

      <h2>Conformance Status</h2>
      <p>We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.</p>

      <h2>Measures Taken</h2>
      <ul>
        <li>All interactive elements are keyboard focusable</li>
        <li>ARIA labels on all form inputs, icons, and dynamic regions</li>
        <li>Skip-to-content link on every page</li>
        <li>High contrast text and focus outlines</li>
        <li>Screen reader announcements for live regions (notifications, OTP, queue tokens)</li>
        <li>Alt text on all images and QR codes with textual fallbacks</li>
        <li>Dark/Light mode support</li>
      </ul>

      <h2>Known Limitations</h2>
      <p>The interactive map view may not be fully accessible via keyboard. A list-based alternative is always provided.</p>

      <h2>Feedback & Contact</h2>
      <p>
        If you experience accessibility barriers, please contact us:<br />
        Email: support@vaxepi.gov.bd<br />
        Phone: 16789
      </p>
    </div>
  );
}
