"use client";
import { useState } from "react";
import { Loader2, User, Shield, Bell, Link2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { useLang } from "@/hooks/useLang";

export default function ProfilePage() {
  const { t } = useLang();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await fetch("/api/users/u1", { method: "PUT" });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-bold">Profile</h1>

      {saved && (
        <div role="status" className="rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-800 dark:bg-green-950 dark:text-green-200">
          Profile updated successfully.
        </div>
      )}

      {/* Personal Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User size={16} /> {t("profile.personalInfo")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { id: "name", label: "Full Name", type: "text", defaultValue: "Istiak Adil" },
                { id: "nid", label: "NID Number", type: "text", defaultValue: "XXXX-XXXX-XXXX" },
                { id: "phone", label: "Phone", type: "tel", defaultValue: "+8801XXXXXXXXX" },
                { id: "dob", label: "Date of Birth", type: "date", defaultValue: "1995-06-15" },
                { id: "email", label: "Email (optional)", type: "email", defaultValue: "" },
              ].map(({ id, label, type, defaultValue }) => (
                <div key={id}>
                  <label htmlFor={id} className="block text-sm font-medium mb-1">{label}</label>
                  <Input id={id} type={type} defaultValue={defaultValue} aria-describedby={`${id}-error`} />
                </div>
              ))}
              <div className="sm:col-span-2">
                <label htmlFor="address" className="block text-sm font-medium mb-1">Address</label>
                <Input id="address" type="text" defaultValue="Agrabad, Chattogram" />
              </div>
            </div>
            <Button type="submit" disabled={saving}>
              {saving && <Loader2 size={14} className="mr-2 animate-spin" />}
              Save Changes
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Security */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield size={16} /> Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span>Two-Factor Authentication</span>
            <input type="checkbox" defaultChecked aria-label="Enable 2FA" className="rounded" />
          </div>
          <div className="flex items-center justify-between text-sm">
            <span>Active Sessions</span>
            <Button variant="ghost" size="sm">Manage</Button>
          </div>
          <Button variant="danger" size="sm">Sign Out All Devices</Button>
        </CardContent>
      </Card>

      {/* Consent */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell size={16} /> {t("profile.consent")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { label: "Share data with health authority", key: "data" },
            { label: "SMS appointment reminders", key: "sms" },
            { label: "Email reminders", key: "email" },
          ].map(({ label, key }) => (
            <label key={key} className="flex items-center justify-between text-sm">
              <span>{label}</span>
              <input type="checkbox" defaultChecked aria-label={label} className="rounded" />
            </label>
          ))}
        </CardContent>
      </Card>

      {/* Connected Accounts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Link2 size={16} /> Connected Accounts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {["Google", "Facebook"].map((provider) => (
            <div key={provider} className="flex items-center justify-between text-sm">
              <span>{provider}</span>
              <Button variant="secondary" size="sm">Connect</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
