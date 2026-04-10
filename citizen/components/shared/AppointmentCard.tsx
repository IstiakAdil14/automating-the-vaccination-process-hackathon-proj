import Link from "next/link";
import { Calendar, MapPin, Clock, QrCode } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Appointment } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function AppointmentCard({ appointment }: { appointment: Appointment }) {
  const statusVariant = {
    upcoming: "info",
    completed: "success",
    cancelled: "danger",
  } as const;

  return (
    <Card>
      <CardContent className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-2">
            <Badge variant={statusVariant[appointment.status]}>
              {appointment.status}
            </Badge>
            <span className="text-sm font-medium">{appointment.vaccineType}</span>
          </div>
          <p className="font-semibold">{appointment.centerName}</p>
          <div className="flex flex-wrap gap-3 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Calendar size={14} /> {formatDate(appointment.date)}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} /> {appointment.time}
            </span>
          </div>
        </div>
        {appointment.status === "upcoming" && (
          <Link href={`/vaccine-card/${appointment.userId}`}>
            <Button variant="secondary" size="sm">
              <QrCode size={14} className="mr-1" /> View QR
            </Button>
          </Link>
        )}
      </CardContent>
    </Card>
  );
}
