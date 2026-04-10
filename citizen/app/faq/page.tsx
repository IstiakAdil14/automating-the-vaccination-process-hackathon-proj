"use client";
import { useState } from "react";
import { Search, ChevronDown, ChevronUp } from "lucide-react";
import { useLang } from "@/hooks/useLang";

const faqs = [
  { id: "1", category: "booking", question: "How do I book a vaccination appointment?", answer: "Go to Book Appointment, search for a center near you, select an available slot, and confirm your booking. You'll receive an SMS/email confirmation." },
  { id: "2", category: "booking", question: "Can I book for a family member?", answer: "Yes. Go to Family, add the family member, then use the Book button on their card to schedule an appointment on their behalf." },
  { id: "3", category: "booking", question: "How do I cancel or reschedule?", answer: "Go to your Dashboard, find the appointment, and use the Cancel or Reschedule option. Cancellations must be made at least 24 hours in advance." },
  { id: "4", category: "vaccine-safety", question: "Are the vaccines safe?", answer: "All vaccines available through VaxEPI are approved by the Bangladesh DGDA and WHO. Side effects are typically mild and temporary." },
  { id: "5", category: "vaccine-safety", question: "What should I do after vaccination?", answer: "Stay at the center for 15–30 minutes for observation. Report any side effects using the Health Tracker. Drink plenty of water and rest." },
  { id: "6", category: "vaccine-card", question: "How do I get my digital vaccine card?", answer: "After vaccination, your card is automatically generated. Go to Vaccine Card to view, download, or share it." },
  { id: "7", category: "vaccine-card", question: "Can I upload a paper vaccine card?", answer: "Yes. Use the OCR upload feature on the Vaccine Card page to scan and import your paper records." },
  { id: "8", category: "technical", question: "The app is not loading. What should I do?", answer: "Try refreshing the page or clearing your browser cache. If the issue persists, contact support at 16789." },
];

const categories = [
  { key: "all", label: "All" },
  { key: "booking", label: "Booking" },
  { key: "vaccine-safety", label: "Vaccine Safety" },
  { key: "vaccine-card", label: "Vaccine Card" },
  { key: "technical", label: "Technical" },
];

export default function FaqPage() {
  const { t } = useLang();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered = faqs.filter(
    (f) =>
      (category === "all" || f.category === category) &&
      (f.question.toLowerCase().includes(query.toLowerCase()) ||
        f.answer.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-bold">Frequently Asked Questions</h1>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("faq.searchPlaceholder")}
          aria-label="Search FAQs"
          className="h-10 w-full rounded-lg border border-gray-300 bg-white pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900"
        />
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {categories.map((c) => (
          <button
            key={c.key}
            onClick={() => setCategory(c.key)}
            aria-pressed={category === c.key}
            className={`rounded-full border px-3 py-1 text-sm transition-colors ${
              category === c.key
                ? "border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                : "border-gray-300 hover:border-blue-300 dark:border-gray-700"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* FAQ Accordion */}
      <dl className="space-y-2">
        {filtered.length === 0 && (
          <p className="text-sm text-gray-500">No results found.</p>
        )}
        {filtered.map((faq) => (
          <div key={faq.id} className="rounded-xl border border-gray-200 dark:border-gray-800">
            <dt>
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                aria-expanded={openId === faq.id}
                className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl"
              >
                {faq.question}
                {openId === faq.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </dt>
            {openId === faq.id && (
              <dd className="px-4 pb-4 text-sm text-gray-600 dark:text-gray-400">
                {faq.answer}
              </dd>
            )}
          </div>
        ))}
      </dl>
    </div>
  );
}
