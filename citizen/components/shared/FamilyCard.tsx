import Link from "next/link";
import { User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FamilyMember } from "@/lib/types";

export function FamilyCard({ member }: { member: FamilyMember }) {
  const statusVariant = {
    complete: "success",
    partial: "warning",
    none: "danger",
  } as const;

  return (
    <Card>
      <CardContent className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900">
          <User size={20} />
        </div>
        <div className="flex-1">
          <p className="font-medium">{member.name}</p>
          <p className="text-sm text-gray-500">{member.relation}</p>
        </div>
        <Badge variant={statusVariant[member.vaccinationStatus]}>
          {member.vaccinationStatus}
        </Badge>
        <div className="flex gap-2">
          <Link href={`/book?familyMemberId=${member.id}`}>
            <Button size="sm" variant="secondary">Book</Button>
          </Link>
          <Link href={`/family/${member.id}`}>
            <Button size="sm" variant="ghost">View</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
