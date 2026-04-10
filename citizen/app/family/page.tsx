"use client";
import { useState } from "react";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { FamilyCard } from "@/components/shared/FamilyCard";
import { OcrUpload } from "@/components/shared/OcrUpload";
import { FamilyMember } from "@/lib/types";
import { useLang } from "@/hooks/useLang";

const initialMembers: FamilyMember[] = [
  { id: "f1", userId: "u1", name: "Fatema Begum", relation: "Mother", dob: "1965-03-10", vaccinationStatus: "complete" },
  { id: "f2", userId: "u1", name: "Rahim Adil", relation: "Father", dob: "1960-07-22", vaccinationStatus: "partial" },
];

export default function FamilyPage() {
  const { t } = useLang();
  const [members, setMembers] = useState<FamilyMember[]>(initialMembers);
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ name: "", relation: "", nid: "", dob: "" });

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    const newMember: FamilyMember = {
      id: `f${Date.now()}`,
      userId: "u1",
      ...form,
      vaccinationStatus: "none",
    };
    setMembers((prev) => [...prev, newMember]);
    setAddOpen(false);
    setForm({ name: "", relation: "", nid: "", dob: "" });
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Family</h1>
        <Button onClick={() => setAddOpen(true)}>
          <UserPlus size={16} className="mr-2" /> {t("family.addMember")}
        </Button>
      </div>

      <ul className="space-y-3" aria-label="Family members list">
        {members.map((m) => (
          <li key={m.id}>
            <FamilyCard member={m} />
          </li>
        ))}
        {members.length === 0 && (
          <p className="text-sm text-gray-500">No family members added yet.</p>
        )}
      </ul>

      {/* Add Member Modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title={t("family.addMember")}>
        <form onSubmit={handleAdd} className="space-y-4">
          {[
            { id: "name", label: "Full Name", type: "text", placeholder: "Full name" },
            { id: "nid", label: "NID (optional)", type: "text", placeholder: "National ID" },
            { id: "dob", label: "Date of Birth", type: "date", placeholder: "" },
          ].map(({ id, label, type, placeholder }) => (
            <div key={id}>
              <label htmlFor={id} className="block text-sm font-medium mb-1">{label}</label>
              <Input
                id={id}
                type={type}
                placeholder={placeholder}
                value={form[id as keyof typeof form]}
                onChange={(e) => setForm((f) => ({ ...f, [id]: e.target.value }))}
                required={id !== "nid"}
              />
            </div>
          ))}
          <div>
            <label htmlFor="relation" className="block text-sm font-medium mb-1">{t("family.relation")}</label>
            <select
              id="relation"
              value={form.relation}
              onChange={(e) => setForm((f) => ({ ...f, relation: e.target.value }))}
              required
              aria-label="Select relation"
              className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm dark:border-gray-700 dark:bg-gray-900"
            >
              <option value="">Select relation</option>
              {["Spouse", "Mother", "Father", "Son", "Daughter", "Sibling", "Other"].map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>

          <OcrUpload
            endpoint="/api/family/ocr-upload"
            onResult={(data) => setForm((f) => ({ ...f, ...data }))}
          />

          <Button type="submit" className="w-full">Add Member</Button>
        </form>
      </Modal>
    </div>
  );
}
