"use client";
import { useState } from "react";
import { Loader2, Printer, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent } from "@/components/ui/Card";
import { useLang } from "@/hooks/useLang";
import { CheckinToken } from "@/lib/types";

export default function CheckinPage() {
  const { t } = useLang();
  const [step, setStep] = useState<"form" | "token">("form");
  const [identifier, setIdentifier] = useState("");
  const [vaccine, setVaccine] = useState("");
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState<CheckinToken | null>(null);

  async function handleCheckin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/checkin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, centerId: "c1", vaccineType: vaccine }),
      });
      const data = await res.json();
      setToken(data.token ?? {
        id: "t1", tokenNumber: 42, centerId: "c1", userId: "u1", estimatedWait: 25, status: "waiting",
      });
      setStep("token");
    } catch {
      // handle error
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-12 space-y-6">
      <h1 className="text-2xl font-bold">Walk-in Check-In</h1>

      {step === "form" && (
        <Card>
          <CardContent className="pt-6">
            <form onSubmit={handleCheckin} className="space-y-4">
              <div>
                <label htmlFor="identifier" className="block text-sm font-medium mb-1">NID or Phone</label>
                <Input
                  id="identifier"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="+8801XXXXXXXXX or NID"
                  required
                />
              </div>
              <div>
                <label htmlFor="vaccine" className="block text-sm font-medium mb-1">Vaccine Type</label>
                <select
                  id="vaccine"
                  value={vaccine}
                  onChange={(e) => setVaccine(e.target.value)}
                  required
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm dark:border-gray-700 dark:bg-gray-900"
                >
                  <option value="">Select vaccine</option>
                  {["Covaxin", "Pfizer", "Moderna", "AstraZeneca"].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </div>
              <div className="rounded-lg bg-blue-50 p-3 text-sm text-blue-800 dark:bg-blue-950 dark:text-blue-200">
                Please bring your NID card and any previous vaccination records.
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 size={14} className="mr-2 animate-spin" />}
                {t("checkin.getToken")}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {step === "token" && token && (
        <Card>
          <CardContent className="pt-6 text-center space-y-4">
            <p className="text-sm text-gray-500">Your Token Number</p>
            <div className="text-6xl font-bold text-blue-600">#{token.tokenNumber}</div>
            <div className="flex items-center justify-center gap-2 text-gray-600">
              <Clock size={16} />
              <span className="text-sm">
                {t("checkin.estimatedWait")}: ~{token.estimatedWait} minutes
              </span>
            </div>
            <div
              aria-live="polite"
              className="rounded-lg bg-yellow-50 border border-yellow-200 px-4 py-2 text-sm text-yellow-800 dark:bg-yellow-950 dark:text-yellow-200"
            >
              Status: <strong>{token.status}</strong> — Please wait in the designated area.
            </div>
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => window.print()}
            >
              <Printer size={14} className="mr-2" /> Print Token
            </Button>
            <button
              onClick={() => setStep("form")}
              className="text-sm text-gray-500 hover:underline"
            >
              New check-in
            </button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
