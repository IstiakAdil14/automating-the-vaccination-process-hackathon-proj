import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Clock, Phone, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Center } from "@/lib/types";

export const metadata: Metadata = {
  title: "Vaccination Centers Map",
  description: "Find vaccination centers near you with real-time availability.",
};

const mockCenters: Center[] = [
  { id: "c1", name: "Chattogram Central Health Center", address: "Agrabad, Chattogram", district: "Chattogram", lat: 22.33, lng: 91.83, phone: "031-XXXXXX", hours: "08:00–16:00", walkInAllowed: true, vaccines: ["Covaxin", "Pfizer"], capacity: 200 },
  { id: "c2", name: "Dhaka North City Health Center", address: "Gulshan, Dhaka", district: "Dhaka", lat: 23.79, lng: 90.41, phone: "02-XXXXXXX", hours: "08:00–14:00", walkInAllowed: false, vaccines: ["Moderna", "AstraZeneca"], capacity: 150 },
  { id: "c3", name: "Sylhet District Health Complex", address: "Zindabazar, Sylhet", district: "Sylhet", lat: 24.89, lng: 91.87, phone: "0821-XXXXXX", hours: "09:00–15:00", walkInAllowed: true, vaccines: ["Covaxin"], capacity: 100 },
];

export default function CentersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-bold">Vaccination Centers</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-3" role="group" aria-label="Filter centers">
        <select
          aria-label="Filter by vaccine type"
          className="h-9 rounded-lg border border-gray-300 bg-white px-3 text-sm dark:border-gray-700 dark:bg-gray-900"
        >
          <option value="">All Vaccines</option>
          <option>Covaxin</option>
          <option>Pfizer</option>
          <option>Moderna</option>
          <option>AstraZeneca</option>
        </select>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="rounded" /> Open Now
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="rounded" /> Walk-in Allowed
        </label>
      </div>

      {/* Map placeholder */}
      <div
        className="h-64 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center border border-gray-200 dark:border-gray-700"
        role="img"
        aria-label="Interactive map of vaccination centers — Google Maps integration required"
      >
        <div className="text-center text-gray-400">
          <MapPin size={40} className="mx-auto mb-2" />
          <p className="text-sm">Map view — Google Maps API integration</p>
        </div>
      </div>

      {/* Center List */}
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" aria-label="Vaccination centers list">
        {mockCenters.map((center) => (
          <li key={center.id}>
            <Card className="h-full flex flex-col">
              <CardContent className="flex-1 space-y-3">
                <div>
                  <h2 className="font-semibold">{center.name}</h2>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                    <MapPin size={12} /> {center.address}
                  </p>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <Clock size={12} /> Open today {center.hours}
                  </p>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <Phone size={12} /> {center.phone}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1">
                  {center.vaccines.map((v) => (
                    <Badge key={v} variant="info">{v}</Badge>
                  ))}
                  {center.walkInAllowed && (
                    <Badge variant="success">
                      <CheckCircle size={10} className="mr-1" /> Walk-in
                    </Badge>
                  )}
                </div>
                <div className="flex gap-2 pt-1">
                  <Link href={`/centers/${center.id}`} className="flex-1">
                    <Button variant="secondary" size="sm" className="w-full">Details</Button>
                  </Link>
                  <Link href={`/book?centerId=${center.id}`} className="flex-1">
                    <Button size="sm" className="w-full">Book</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
