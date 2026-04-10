import type { Metadata } from "next";
import Link from "next/link";
import { Download, Share2, QrCode, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { VaccineCard as VaccineCardType } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Digital Vaccine Card",
  description: "Your digital vaccination certificate with QR code.",
};

const mockCard: VaccineCardType = {
  userId: "u1",
  name: "Istiak Adil",
  nid: "XXXX-XXXX-XXXX",
  verified: true,
  qrCode: "VX-2026-U1-001",
  doses: [
    { id: "d1", date: "2025-01-10", center: "Chattogram Central Health Center", vaccineType: "Covaxin", batchNumber: "CVX-2025-001", staffName: "Dr. Rahman" },
    { id: "d2", date: "2025-02-14", center: "Chattogram Central Health Center", vaccineType: "Covaxin", batchNumber: "CVX-2025-002", staffName: "Dr. Rahman" },
  ],
};

export default function VaccineCardPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Digital Vaccine Card</h1>
        {mockCard.verified && (
          <Badge variant="success">
            <CheckCircle size={12} className="mr-1" /> Verified
          </Badge>
        )}
      </div>

      {/* Card Visual */}
      <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-blue-200 text-sm">VaxEPI — Digital Vaccine Card</p>
            <h2 className="text-xl font-bold mt-1">{mockCard.name}</h2>
            <p className="text-blue-200 text-sm">NID: {mockCard.nid}</p>
            <p className="text-blue-200 text-sm mt-1">{mockCard.doses.length} dose(s) recorded</p>
          </div>
          <div
            className="flex h-20 w-20 items-center justify-center rounded-xl bg-white/20"
            role="img"
            aria-label={`QR code. Verification code: ${mockCard.qrCode}`}
          >
            <QrCode size={48} className="text-white" />
          </div>
        </div>
        <p className="mt-4 text-xs text-blue-200 font-mono">
          Verification: {mockCard.qrCode}
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <Button variant="secondary">
          <Download size={14} className="mr-2" /> Download PDF
        </Button>
        <Button variant="secondary">
          <Share2 size={14} className="mr-2" /> Share & Verify
        </Button>
        <Link href={`/vaccine-card/${mockCard.userId}/upload`}>
          <Button variant="ghost">Upload Paper Card (OCR)</Button>
        </Link>
      </div>

      {/* Dose History */}
      <Card>
        <CardHeader><CardTitle>Dose History</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-800 text-left text-gray-500">
                  <th className="pb-2 pr-4">Date</th>
                  <th className="pb-2 pr-4">Vaccine</th>
                  <th className="pb-2 pr-4">Center</th>
                  <th className="pb-2 pr-4">Batch</th>
                  <th className="pb-2">Staff</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {mockCard.doses.map((dose) => (
                  <tr key={dose.id}>
                    <td className="py-2 pr-4">{formatDate(dose.date)}</td>
                    <td className="py-2 pr-4"><Badge variant="info">{dose.vaccineType}</Badge></td>
                    <td className="py-2 pr-4">{dose.center}</td>
                    <td className="py-2 pr-4 font-mono text-xs">{dose.batchNumber}</td>
                    <td className="py-2">{dose.staffName}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
