"use client";
import { useState } from "react";
import { Bell, Calendar, Megaphone, Settings, Info } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Notification } from "@/lib/types";
import { useLang } from "@/hooks/useLang";
import { formatDate } from "@/lib/utils";

const mockNotifications: Notification[] = [
  { id: "n1", userId: "u1", type: "reminder", title: "Appointment Reminder", message: "Your appointment is on 12 May 2026 at 10:30 AM at Chattogram Central.", read: false, createdAt: "2026-05-10T08:00:00Z" },
  { id: "n2", userId: "u1", type: "broadcast", title: "New Vaccine Available", message: "Booster doses are now available at all centers nationwide.", read: false, createdAt: "2026-05-08T10:00:00Z" },
  { id: "n3", userId: "u1", type: "system", title: "Profile Updated", message: "Your profile information was updated successfully.", read: true, createdAt: "2026-05-05T14:00:00Z" },
];

const typeIcon = {
  reminder: <Calendar size={16} className="text-blue-500" />,
  broadcast: <Megaphone size={16} className="text-purple-500" />,
  system: <Info size={16} className="text-gray-500" />,
  appointment: <Bell size={16} className="text-green-500" />,
};

type Tab = "all" | "unread";

export default function NotificationsPage() {
  const { t: translate } = useLang();
  const [tab, setTab] = useState<Tab>("all");
  const [notifications, setNotifications] = useState(mockNotifications);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const displayed = tab === "unread" ? notifications.filter((n) => !n.read) : notifications;

  function markRead(id: string) {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Notifications</h1>
        <Button variant="ghost" size="sm" onClick={() => setSettingsOpen(!settingsOpen)}>
          <Settings size={16} className="mr-2" /> {translate("notifications.settings")}
        </Button>
      </div>

      {/* Settings Panel */}
      {settingsOpen && (
        <Card>
          <CardContent className="space-y-3 pt-4">
            <p className="font-medium text-sm">Notification Preferences</p>
            {[
              { label: "SMS Reminders", key: "sms" },
              { label: "Email Reminders", key: "email" },
              { label: "Push Notifications", key: "push" },
            ].map(({ label, key }) => (
              <label key={key} className="flex items-center justify-between text-sm">
                <span>{label}</span>
                <input type="checkbox" defaultChecked className="rounded" aria-label={label} />
              </label>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Tabs */}
      <div className="flex gap-1 rounded-lg bg-gray-100 p-1 dark:bg-gray-800 w-fit" role="tablist">
        {(["all", "unread"] as Tab[]).map((tabKey) => (
          <button
            key={tabKey}
            role="tab"
            aria-selected={tab === tabKey}
            onClick={() => setTab(tabKey)}
            className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
              tab === tabKey ? "bg-white shadow dark:bg-gray-900" : "text-gray-500 hover:text-gray-900 dark:hover:text-gray-100"
            }`}
          >
            {tabKey === "all" ? "All" : translate("notifications.unread")}
            {tabKey === "unread" && (
              <span className="ml-1.5 rounded-full bg-blue-500 px-1.5 py-0.5 text-[10px] text-white">
                {notifications.filter((n) => !n.read).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* List */}
      <ul aria-live="polite" className="space-y-3">
        {displayed.length === 0 && (
          <p className="text-sm text-gray-500">No new notifications</p>
        )}
        {displayed.map((n) => (
          <li key={n.id}>
            <Card className={!n.read ? "border-blue-200 dark:border-blue-800" : ""}>
              <CardContent className="flex items-start gap-3 pt-4">
                <div className="mt-0.5">{typeIcon[n.type]}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium">{n.title}</p>
                    {!n.read && <span className="h-2 w-2 rounded-full bg-blue-500" aria-label="Unread" />}
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">{n.message}</p>
                  <p className="text-xs text-gray-400 mt-1">{formatDate(n.createdAt)}</p>
                </div>
                {!n.read && (
                  <button
                    onClick={() => markRead(n.id)}
                    className="text-xs text-blue-600 hover:underline shrink-0"
                  >
                    Mark read
                  </button>
                )}
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
