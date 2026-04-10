"use client";
import Link from "next/link";
import { Syringe } from "lucide-react";
import { useLang } from "@/hooks/useLang";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-950 mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-3">{t("footer.contactTitle")}</h3>
          <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
            <li>{t("footer.email")}</li>
            <li>{t("footer.hours")}</li>
            <li>Hotline: {t("footer.hotline")}</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-1 text-sm">
            {[
              { label: t("footer.links.home"), href: "/" },
              { label: "Book Appointment", href: "/book" },
              { label: "Centers Map", href: "/centers" },
              { label: t("footer.links.faq"), href: "/faq" },
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Use", href: "/terms" },
              { label: "Accessibility", href: "/accessibility" },
            ].map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 focus:outline-none focus:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Operational Metadata */}
        <div>
          <h3 className="font-semibold mb-3">Data Source</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">{t("footer.dataSource")}</p>
          <p className="text-sm text-gray-500 mt-2">
            {t("footer.lastUpdated")}: {new Date().toLocaleDateString()}
          </p>
        </div>

        {/* Consent Controls */}
        <div>
          <h3 className="font-semibold mb-3">{t("footer.reminders")}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            Manage your SMS/Email reminder preferences.
          </p>
          <Link
            href="/profile"
            className="text-sm text-blue-600 hover:underline focus:outline-none focus:underline"
          >
            {t("footer.optOut")}
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200 dark:border-gray-800 px-4 py-4">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <Syringe size={14} className="text-blue-600" />
            <span>{t("footer.copyright")}</span>
          </div>
          <span>{t("footer.license")}</span>
        </div>
      </div>
    </footer>
  );
}
