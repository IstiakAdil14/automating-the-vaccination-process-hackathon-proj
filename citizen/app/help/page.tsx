import type { Metadata } from "next";
import { Search, Phone, Mail, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Chatbot } from "@/components/shared/Chatbot";

export const metadata: Metadata = {
  title: "Help & Support",
  description: "Get help with vaccination booking, vaccine cards, and more.",
};

const articles = [
  { id: "1", title: "How to book an appointment", category: "Booking" },
  { id: "2", title: "How to download your vaccine card", category: "Vaccine Card" },
  { id: "3", title: "Adding family members", category: "Family" },
  { id: "4", title: "What to do after vaccination", category: "Health" },
  { id: "5", title: "Walk-in check-in process", category: "Check-in" },
  { id: "6", title: "Reporting side effects", category: "Health" },
];

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-8">
      <h1 className="text-2xl font-bold">Help & Support</h1>

      {/* Search */}
      <div className="relative max-w-lg">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="search"
          placeholder="Search help articles..."
          aria-label="Search help articles"
          className="h-10 w-full rounded-lg border border-gray-300 bg-white pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900"
        />
      </div>

      {/* Help Articles */}
      <section aria-labelledby="articles-heading">
        <h2 id="articles-heading" className="text-lg font-semibold mb-3">Help Articles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {articles.map((a) => (
            <Card key={a.id} className="hover:border-blue-300 transition-colors cursor-pointer">
              <CardContent className="flex items-center gap-3 py-4">
                <BookOpen size={16} className="text-blue-500 shrink-0" />
                <div>
                  <p className="text-sm font-medium">{a.title}</p>
                  <p className="text-xs text-gray-500">{a.category}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Support */}
      <section aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="text-lg font-semibold mb-3">Contact Support</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card>
            <CardContent className="flex items-center gap-3 py-4">
              <Phone size={20} className="text-blue-500" />
              <div>
                <p className="text-sm font-medium">Hotline</p>
                <p className="text-sm text-gray-500">16789 — Mon–Fri, 8AM–5PM</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-3 py-4">
              <Mail size={20} className="text-blue-500" />
              <div>
                <p className="text-sm font-medium">Email</p>
                <p className="text-sm text-gray-500">support@vaxepi.gov.bd</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
}
