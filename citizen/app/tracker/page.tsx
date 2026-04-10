"use client";
import { useState } from "react";
import { Loader2, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useLang } from "@/hooks/useLang";
import { SideEffectReport } from "@/lib/types";
import { formatDate } from "@/lib/utils";

const SYMPTOMS = ["Fever", "Arm soreness", "Fatigue", "Headache", "Nausea", "Chills", "Rash", "Dizziness"];

const mockReports: SideEffectReport[] = [
  { id: "r1", userId: "u1", date: "2025-01-12", symptoms: ["Mild fever", "Arm soreness"], severity: "mild", notes: "Resolved after 2 days.", staffResponse: "Normal post-vaccination reaction." },
];

export default function TrackerPage() {
  const { t } = useLang();
  const [selected, setSelected] = useState<string[]>([]);
  const [severity, setSeverity] = useState<"mild" | "moderate" | "severe">("mild");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function toggleSymptom(s: string) {
    setSelected((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/health/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms: selected, severity, notes }),
      });
      setSubmitted(true);
    } catch {
      // handle error
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-8">
      <h1 className="text-2xl font-bold">Health Tracker</h1>

      {/* Report Form */}
      <Card>
        <CardHeader><CardTitle>{t("tracker.report")}</CardTitle></CardHeader>
        <CardContent>
          {submitted ? (
            <div className="text-center py-6 space-y-2">
              <div className="text-4xl">✅</div>
              <p className="font-medium">Report submitted successfully.</p>
              <Button variant="secondary" onClick={() => { setSubmitted(false); setSelected([]); setNotes(""); }}>
                Submit another
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Symptoms */}
              <fieldset>
                <legend className="text-sm font-medium mb-2">{t("tracker.symptoms")}</legend>
                <div className="flex flex-wrap gap-2">
                  {SYMPTOMS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => toggleSymptom(s)}
                      aria-pressed={selected.includes(s)}
                      className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                        selected.includes(s)
                          ? "border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                          : "border-gray-300 hover:border-blue-300 dark:border-gray-700"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Severity */}
              <div>
                <label htmlFor="severity" className="block text-sm font-medium mb-1">Severity</label>
                <input
                  id="severity"
                  type="range"
                  min={0}
                  max={2}
                  value={["mild", "moderate", "severe"].indexOf(severity)}
                  onChange={(e) => setSeverity(["mild", "moderate", "severe"][+e.target.value] as typeof severity)}
                  aria-label={`Severity: ${severity}`}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Mild</span><span>Moderate</span><span>Severe</span>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label htmlFor="notes" className="block text-sm font-medium mb-1">Additional Notes</label>
                <textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900"
                  placeholder="Describe your symptoms in detail..."
                />
              </div>

              {/* Emergency guidance */}
              <div className="flex items-start gap-2 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-800 dark:bg-red-950 dark:text-red-200">
                <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                If you experience severe symptoms, seek immediate medical attention or call 16789.
              </div>

              <Button type="submit" className="w-full" disabled={loading || selected.length === 0}>
                {loading && <Loader2 size={14} className="mr-2 animate-spin" />}
                Submit Report
              </Button>
            </form>
          )}
        </CardContent>
      </Card>

      {/* History */}
      <section aria-labelledby="history-heading">
        <h2 id="history-heading" className="text-lg font-semibold mb-3">Report History</h2>
        <div className="space-y-3">
          {mockReports.map((r) => (
            <Card key={r.id}>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{formatDate(r.date)}</span>
                  <Badge variant={r.severity === "mild" ? "success" : r.severity === "moderate" ? "warning" : "danger"}>
                    {r.severity}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{r.symptoms.join(", ")}</p>
                {r.staffResponse && (
                  <p className="text-sm text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950 rounded px-2 py-1">
                    Staff: {r.staffResponse}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
