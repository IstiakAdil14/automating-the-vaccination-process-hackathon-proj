import { redirect } from "next/navigation";

export default async function VaccineCardByIdPage({ params }: { params: Promise<{ id: string }> }) {
  await params;
  redirect("/vaccine-card");
}
