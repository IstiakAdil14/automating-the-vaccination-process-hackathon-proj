"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Syringe, LayoutDashboard, Calendar, QrCode, Users,
  User, Bell, LogOut, Menu, X, ChevronRight, MapPin,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard",    icon: LayoutDashboard, label: "Dashboard"    },
  { href: "/appointments", icon: Calendar,         label: "Appointments" },
  { href: "/centers",      icon: MapPin,           label: "Find Centers" },
  { href: "/vaccine-card", icon: QrCode,           label: "Vaccine Card" },
  { href: "/family",       icon: Users,            label: "Family"       },
  { href: "/profile",      icon: User,             label: "Profile"      },
];

export default function CitizenLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("vaxcare_user");
    sessionStorage.removeItem("vaxcare_user");
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-60 flex flex-col transition-transform duration-300 lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:flex",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
        style={{ background: "var(--surface-raised)", borderRight: "1px solid var(--border)", boxShadow: "var(--shadow-md)" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 py-5" style={{ borderBottom: "1px solid var(--border)" }}>
          <Link href="/" className="flex items-center gap-2.5 outline-none focus:outline-none focus-visible:outline-none" style={{ outline: "none" }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--accent)", boxShadow: "0 4px 12px var(--accent-glow)" }}>
              <Syringe size={16} color="white" strokeWidth={2.5} />
            </div>
            <span className="font-bold text-lg">Vax<span style={{ color: "var(--accent)" }}>Care</span></span>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map(({ href, icon: Icon, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3 px-5 py-2.5 rounded-xl text-lg font-medium transition-all duration-200 group"
                style={
                  active
                    ? { background: "var(--accent-subtle)", color: "var(--accent)" }
                    : { color: "var(--text-secondary)" }
                }
              >
                <Icon size={18} className="transition-transform duration-200 group-hover:scale-110" />
                {label}
                {active && <ChevronRight size={13} className="ml-auto" />}
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="px-3 py-4" style={{ borderTop: "1px solid var(--border)" }}>
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1" style={{ background: "var(--accent-subtle)" }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-base font-bold text-white" style={{ background: "var(--accent)" }}>JD</div>
            <div className="flex-1 min-w-0">
              <p className="text-base font-semibold truncate" style={{ color: "var(--text-primary)" }}>John Doe</p>
              <p className="text-sm truncate" style={{ color: "var(--text-muted)" }}>john@example.com</p>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2 rounded-xl text-base w-full transition-colors hover:bg-red-50" style={{ color: "var(--text-muted)" }}>
            <LogOut size={18} />
            Sign out
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black/20 backdrop-blur-sm lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex items-center justify-between px-6 py-4" style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)", backdropFilter: "blur(20px)" }}>
          <button className="lg:hidden p-2 rounded-lg" style={{ color: "var(--text-secondary)" }} onClick={() => setSidebarOpen(true)}>
            <Menu size={20} />
          </button>
          <div className="hidden lg:block">
            <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>
              {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>
          <div className="flex items-center gap-3 ml-auto">
            <button className="relative p-2 rounded-xl transition-colors hover:bg-[var(--accent-subtle)]" style={{ color: "var(--text-secondary)" }}>
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: "var(--accent)" }} />
            </button>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ background: "var(--accent)" }}>JD</div>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
