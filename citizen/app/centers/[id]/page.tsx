import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Clock, Phone, Package, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Center Details" };

const mockCenter = {
  id: "c1", name: "Chattogram Central Health Center", address: "Agrabad, Chattogram",
  district: "Chattogram", phone: "031-XXXXXX", hours: "08:00–16:00",
  walkInAllowed: true, vaccines: ["Covaxin", "Pfizer"], capacity: 200,
  inventory: [{ vaccine: "Covaxin", stock: 450 }, { vaccine: "Pfizer", stock: 120 }],
  staffOnDuty: 8, lat: 22.33, lng: 91.83,
};

export default async function CenterDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{mockCenter.name}</h1>
        <p className="text-gray-500 flex items-center gap-1 mt-1">
          <MapPin size={14} /> {mockCenter.address}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card>
          <CardHeader><CardTitle>Details</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="flex items-center gap-2"><Clock size={14} /> Open today {mockCenter.hours}</p>
            <p className="flex items-center gap-2"><Phone size={14} /> {mockCenter.phone}</p>
            <p>Capacity: {mockCenter.capacity} per day</p>
            <p>Staff on duty: {mockCenter.staffOnDuty}</p>
            <div className="flex flex-wrap gap-1 pt-1">
              {mockCenter.vaccines.map((v) => <Badge key={v} variant="info">{v}</Badge>)}
              {mockCenter.walkInAllowed && <Badge variant="success">Walk-in</Badge>}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle><Package size={16} className="inline mr-2" />Inventory</CardTitle></CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {mockCenter.inventory.map((item) => (
                <li key={item.vaccine} className="flex justify-between text-sm">
                  <span>{item.vaccine}</span>
                  <Badge variant={item.stock > 200 ? "success" : item.stock > 50 ? "warning" : "danger"}>
                    {item.stock} doses
                  </Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div
        className="h-48 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center border border-gray-200 dark:border-gray-700"
        role="img"
        aria-label="Map showing center location"
      >
        <div className="text-center text-gray-400 text-sm">
          <MapPin size={32} className="mx-auto mb-1" />
          Google Maps — {mockCenter.lat}, {mockCenter.lng}
        </div>
      </div>

      <div className="flex gap-3">
        <Link href={`/book?centerId=${id}`} className="flex-1">
          <Button className="w-full">Book Appointment</Button>
        </Link>
        <a
          href={`https://maps.google.com/?q=${mockCenter.lat},${mockCenter.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1"
        >
          <Button variant="secondary" className="w-full">
            <ExternalLink size={14} className="mr-2" /> Get Directions
          </Button>
        </a>
      </div>
    </div>
  );
}
