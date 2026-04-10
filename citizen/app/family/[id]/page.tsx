import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Family Member" };

const mockMember = {
  id: "f1", name: "Fatema Begum", relation: "Mother", dob: "1965-03-10",
  vaccinationStatus: "complete" as const,
  appointments: [
    { id: "a1", date: "2025-01-10", center: "Chattogram Central", vaccine: "Covaxin", status: "completed" },
  ],
  sideEffects: [
    { id: "se1", date: "2025-01-12", symptoms: ["Mild fever", "Arm soreness"], severity: "mild" },
  ],
};

export default async function FamilyMemberPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <Link href="/family" className="flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600">
        <ArrowLeft size={14} /> Back to Family
      </Link>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{mockMember.name}</h1>
          <p className="text-gray-500">{mockMember.relation} · DOB: {formatDate(mockMember.dob)}</p>
        </div>
        <Badge variant={mockMember.vaccinationStatus === "complete" ? "success" : "warning"}>
          {mockMember.vaccinationStatus}
        </Badge>
      </div>

      <Card>
        <CardHeader><CardTitle>Vaccination Timeline</CardTitle></CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {mockMember.appointments.map((a) => (
              <li key={a.id} className="flex items-center gap-3 text-sm">
                <Calendar size={14} className="text-blue-500 shrink-0" />
                <span>{formatDate(a.date)} — {a.center} — {a.vaccine}</span>
                <Badge variant="success">{a.status}</Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Side Effect Reports</CardTitle></CardHeader>
        <CardContent>
          {mockMember.sideEffects.length > 0 ? (
            <ul className="space-y-2">
              {mockMember.sideEffects.map((r) => (
                <li key={r.id} className="text-sm">
                  <span className="font-medium">{formatDate(r.date)}</span> — {r.symptoms.join(", ")}
                  <Badge variant="warning" className="ml-2">{r.severity}</Badge>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500">No side effects reported.</p>
          )}
        </CardContent>
      </Card>

      <Link href={`/book?familyMemberId=${id}`}>
        <Button className="w-full">Book Appointment for {mockMember.name}</Button>
      </Link>
    </div>
  );
}
