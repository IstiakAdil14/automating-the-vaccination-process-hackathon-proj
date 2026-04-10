"use client";
import { useState } from "react";
import { Search, MapPin, Clock, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { useLang } from "@/hooks/useLang";
import { Center, Slot } from "@/lib/types";

const mockCenters: Center[] = [
  { id: "c1", name: "Chattogram Central Health Center", address: "Agrabad, Chattogram", district: "Chattogram", lat: 22.33, lng: 91.83, phone: "031-XXXXXX", hours: "08:00–16:00", walkInAllowed: true, vaccines: ["Covaxin", "Pfizer"], capacity: 200 },
  { id: "c2", name: "Dhaka North City Health Center", address: "Gulshan, Dhaka", district: "Dhaka", lat: 23.79, lng: 90.41, phone: "02-XXXXXXX", hours: "08:00–14:00", walkInAllowed: false, vaccines: ["Moderna", "AstraZeneca"], capacity: 150 },
];

const mockSlots: Slot[] = [
  { id: "s1", centerId: "c1", date: "2026-05-12", time: "09:00", available: 5, total: 20 },
  { id: "s2", centerId: "c1", date: "2026-05-12", time: "10:30", available: 12, total: 20 },
  { id: "s3", centerId: "c1", date: "2026-05-12", time: "13:00", available: 0, total: 20 },
];

export default function BookClient() {
  const { t } = useLang();
  const [query, setQuery] = useState("");
  const [selectedCenter, setSelectedCenter] = useState<Center | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [booked, setBooked] = useState(false);
  const [reminderOn, setReminderOn] = useState(true);

  const filtered = mockCenters.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.district.toLowerCase().includes(query.toLowerCase())
  );

  async function handleBook() {
    setLoading(true);
    try {
      await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ centerId: selectedCenter?.id, slot: selectedSlot?.id }),
      });
      setBooked(true);
      setConfirmOpen(false);
    } catch {
      // handle error
    } finally {
      setLoading(false);
    }
  }

  if (booked) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center space-y-4">
        <div className="text-5xl">✅</div>
        <h1 className="text-2xl font-bold">Appointment Booked!</h1>
        <p className="text-gray-500">
          {selectedCenter?.name} — {selectedSlot?.date} at {selectedSlot?.time}
        </p>
        <Button onClick={() => { setBooked(false); setSelectedCenter(null); setSelectedSlot(null); }}>
          Book Another
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-bold">Book Appointment</h1>

      {/* AI Suggestion Banner */}
      <div className="flex items-center gap-3 rounded-xl bg-blue-50 border border-blue-200 px-4 py-3 dark:bg-blue-950 dark:border-blue-800">
        <Sparkles size={18} className="text-blue-600 shrink-0" />
        <p className="text-sm text-blue-800 dark:text-blue-200">
          <strong>AI Suggestion:</strong> Chattogram Central Health Center has the best availability this week with 17 open slots.
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-lg">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("book.searchPlaceholder")}
          className="pl-9"
          aria-label="Search vaccination centers"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Center List */}
        <section aria-labelledby="centers-list-heading">
          <h2 id="centers-list-heading" className="text-base font-semibold mb-3">
            Available Centers ({filtered.length})
          </h2>
          <ul className="space-y-3">
            {filtered.map((center) => (
              <li key={center.id}>
                <button
                  onClick={() => setSelectedCenter(center)}
                  className={`w-full text-left rounded-xl border p-4 transition-colors hover:border-blue-400 ${
                    selectedCenter?.id === center.id
                      ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
                      : "border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900"
                  }`}
                  aria-pressed={selectedCenter?.id === center.id}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold">{center.name}</p>
                      <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                        <MapPin size={12} /> {center.address}
                      </p>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <Clock size={12} /> {center.hours}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {center.vaccines.map((v) => (
                          <Badge key={v} variant="info">{v}</Badge>
                        ))}
                        {center.walkInAllowed && <Badge variant="success">Walk-in</Badge>}
                      </div>
                    </div>
                  </div>
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <p className="text-sm text-gray-500">{t("book.noSlots")}</p>
            )}
          </ul>
        </section>

        {/* Slot Picker */}
        {selectedCenter && (
          <section aria-labelledby="slots-heading">
            <h2 id="slots-heading" className="text-base font-semibold mb-3">
              Available Slots — {selectedCenter.name}
            </h2>
            <div
              role="grid"
              aria-label="Time slots"
              className="grid grid-cols-2 gap-3"
            >
              {mockSlots
                .filter((s) => s.centerId === selectedCenter.id)
                .map((slot) => (
                  <button
                    key={slot.id}
                    role="gridcell"
                    disabled={slot.available === 0}
                    onClick={() => setSelectedSlot(slot)}
                    aria-pressed={selectedSlot?.id === slot.id}
                    aria-label={`${slot.time}, ${slot.available} slots available`}
                    className={`rounded-xl border p-3 text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                      selectedSlot?.id === slot.id
                        ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
                        : "border-gray-200 bg-white hover:border-blue-300 dark:border-gray-800 dark:bg-gray-900"
                    }`}
                  >
                    <p className="font-semibold">{slot.time}</p>
                    <p className="text-gray-500">{slot.available}/{slot.total} available</p>
                  </button>
                ))}
            </div>

            {selectedSlot && (
              <Button
                className="mt-4 w-full"
                onClick={() => setConfirmOpen(true)}
              >
                Book this slot
              </Button>
            )}
          </section>
        )}
      </div>

      {/* Confirmation Modal */}
      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title={t("book.confirmationTitle")}
      >
        <div className="space-y-4">
          <div className="rounded-lg bg-gray-50 p-4 text-sm space-y-1 dark:bg-gray-800">
            <p><strong>Center:</strong> {selectedCenter?.name}</p>
            <p><strong>Date:</strong> {selectedSlot?.date}</p>
            <p><strong>Time:</strong> {selectedSlot?.time}</p>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={reminderOn}
              onChange={(e) => setReminderOn(e.target.checked)}
              aria-label="Enable SMS/Email reminders"
            />
            Send me SMS/Email reminders
          </label>
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" required className="mt-0.5" />
            I consent to share my vaccination data with the health authority.
          </label>
          <Button className="w-full" onClick={handleBook} disabled={loading}>
            {loading && <Loader2 size={14} className="mr-2 animate-spin" />}
            Confirm Booking
          </Button>
        </div>
      </Modal>
    </div>
  );
}
