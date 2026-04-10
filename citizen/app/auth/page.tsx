"use client";
import { useState } from "react";
import Link from "next/link";
import { Syringe, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useLang } from "@/hooks/useLang";

type Step = "identifier" | "otp" | "register";

export default function AuthPage() {
  const { t } = useLang();
  const [step, setStep] = useState<Step>("identifier");
  const [identifier, setIdentifier] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await fetch("/api/auth/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier }),
      });
      setStep("otp");
    } catch {
      setError("Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, otp: otp.join("") }),
      });
      if (!res.ok) throw new Error();
      window.location.href = "/";
    } catch {
      setError("Invalid OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleOtpChange(index: number, value: string) {
    if (!/^\d?$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        {/* Logo */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-blue-600 text-2xl font-bold mb-2">
            <Syringe size={28} /> VaxEPI
          </div>
          <h1 className="text-xl font-semibold">
            {step === "identifier" ? t("auth.signIn") : step === "otp" ? "Verify OTP" : "Create Account"}
          </h1>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          {error && (
            <div role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
              {error}
            </div>
          )}

          {step === "identifier" && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label htmlFor="identifier" className="block text-sm font-medium mb-1">
                  {t("auth.enterNid")}
                </label>
                <Input
                  id="identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="+8801XXXXXXXXX or NID"
                  required
                  autoComplete="tel"
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 size={14} className="mr-2 animate-spin" />}
                {t("auth.sendOtp")}
              </Button>
              <p className="text-center text-sm text-gray-500">
                New citizen?{" "}
                <button type="button" onClick={() => setStep("register")} className="text-blue-600 hover:underline">
                  Create account
                </button>
              </p>
            </form>
          )}

          {step === "otp" && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Enter the 6-digit code sent to <strong>{identifier}</strong>
              </p>
              <div className="flex gap-2 justify-center" role="group" aria-label="OTP input">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    id={`otp-${i}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    aria-label={`OTP digit ${i + 1}`}
                    className="h-12 w-10 rounded-lg border border-gray-300 text-center text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900"
                  />
                ))}
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 size={14} className="mr-2 animate-spin" />}
                {t("auth.verifyOtp")}
              </Button>
              <div className="flex justify-between text-sm">
                <button type="button" onClick={() => setStep("identifier")} className="text-gray-500 hover:underline">
                  Change number
                </button>
                <button type="button" onClick={handleSendOtp} className="text-blue-600 hover:underline">
                  Resend OTP
                </button>
              </div>
            </form>
          )}

          {step === "register" && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setLoading(true);
                // POST /api/auth/register
                setLoading(false);
                setStep("identifier");
              }}
              className="space-y-4"
            >
              {[
                { id: "name", label: "Full Name", type: "text", placeholder: "Your full name" },
                { id: "nid", label: "NID Number", type: "text", placeholder: "National ID" },
                { id: "phone", label: "Phone", type: "tel", placeholder: "+8801XXXXXXXXX" },
                { id: "dob", label: "Date of Birth", type: "date", placeholder: "" },
              ].map(({ id, label, type, placeholder }) => (
                <div key={id}>
                  <label htmlFor={id} className="block text-sm font-medium mb-1">{label}</label>
                  <Input id={id} type={type} placeholder={placeholder} required />
                </div>
              ))}
              <label className="flex items-start gap-2 text-sm">
                <input type="checkbox" required className="mt-0.5" />
                <span>
                  I agree to the{" "}
                  <Link href="/terms" className="text-blue-600 hover:underline">Terms of Use</Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>
                </span>
              </label>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 size={14} className="mr-2 animate-spin" />}
                Create Account
              </Button>
              <button type="button" onClick={() => setStep("identifier")} className="w-full text-sm text-gray-500 hover:underline">
                Already have an account? Sign in
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
