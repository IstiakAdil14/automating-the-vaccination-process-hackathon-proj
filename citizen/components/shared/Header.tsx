"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu, X, Bell, User, ChevronDown, Search, Syringe,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useLang } from "@/hooks/useLang";
import { cn } from "@/lib/utils";

const navLinks = [
  { key: "nav.home", href: "/" },
  { key: "nav.book", href: "/book" },
  { key: "nav.centers", href: "/centers" },
  { key: "nav.vaccineCard", href: "/vaccine-card" },
  { key: "nav.family", href: "/family" },
  { key: "nav.tracker", href: "/tracker" },
  { key: "nav.help", href: "/help" },
] as const;

// Mock auth state — replace with NextAuth session
const mockUser = { name: "Istiak", loggedIn: true };

export default function Header() {
  const { t, locale, setLocale } = useLang();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const unreadCount = 3;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur dark:border-gray-800 dark:bg-gray-950/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-blue-600 text-lg shrink-0">
            <Syringe size={22} />
            VaxEPI
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 ml-4">
            {navLinks.map(({ key, href }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-gray-100 dark:hover:bg-gray-800",
                  pathname === href
                    ? "text-blue-600 bg-blue-50 dark:bg-blue-950"
                    : "text-gray-700 dark:text-gray-300"
                )}
              >
                {t(key)}
              </Link>
            ))}
          </nav>

          <div className="flex-1" />

          {/* Search */}
          <div className="hidden md:flex items-center relative">
            <Search size={16} className="absolute left-3 text-gray-400" />
            <input
              type="search"
              placeholder="NID / Phone search..."
              aria-label="Search by NID or phone"
              className="h-9 w-52 rounded-lg border border-gray-300 bg-gray-50 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900"
            />
          </div>

          {/* Language Toggle */}
          <button
            onClick={() => setLocale(locale === "en" ? "bn" : "en")}
            aria-label="Toggle language"
            className="rounded-lg border border-gray-300 px-2.5 py-1 text-xs font-semibold hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
          >
            {locale === "en" ? "বাং" : "EN"}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setNotifOpen(!notifOpen)}
              aria-label={`Notifications, ${unreadCount} unread`}
              className="relative rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white font-bold">
                  {unreadCount}
                </span>
              )}
            </button>
            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-xl border border-gray-200 bg-white shadow-lg dark:border-gray-800 dark:bg-gray-900 p-4">
                <p className="font-semibold mb-2">Notifications</p>
                <p className="text-sm text-gray-500">Appointment reminder: 12 May 2026</p>
                <Link href="/notifications" className="mt-3 block text-sm text-blue-600 hover:underline">
                  View all
                </Link>
              </div>
            )}
          </div>

          {/* Auth */}
          {mockUser.loggedIn ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                aria-label="User menu"
                aria-expanded={userMenuOpen}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <User size={18} />
                <span className="hidden sm:inline">{mockUser.name}</span>
                <ChevronDown size={14} />
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-44 rounded-xl border border-gray-200 bg-white shadow-lg dark:border-gray-800 dark:bg-gray-900">
                  {[
                    { label: "Dashboard", href: "/" },
                    { label: "Profile", href: "/profile" },
                  ].map(({ label, href }) => (
                    <Link
                      key={href}
                      href={href}
                      className="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      {label}
                    </Link>
                  ))}
                  <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-800">
                    {t("auth.signOut")}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/auth">
                <Button variant="ghost" size="sm">{t("auth.signIn")}</Button>
              </Link>
              <Link href="/auth">
                <Button size="sm">{t("auth.signUp")}</Button>
              </Link>
            </div>
          )}

          {/* Book CTA — always visible */}
          <Link href="/book" className="hidden sm:block">
            <Button size="sm">{t("cta.bookNow")}</Button>
          </Link>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950 px-4 pb-4"
          >
            {navLinks.map(({ key, href }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {t(key)}
              </Link>
            ))}
            <Link href="/book" onClick={() => setMobileOpen(false)}>
              <Button className="mt-3 w-full">{t("cta.bookNow")}</Button>
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
