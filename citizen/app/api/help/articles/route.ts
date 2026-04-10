import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("query")?.toLowerCase() ?? "";

  const articles = [
    { id: "1", title: "How to book an appointment", category: "Booking", slug: "book-appointment" },
    { id: "2", title: "How to download your vaccine card", category: "Vaccine Card", slug: "download-vaccine-card" },
    { id: "3", title: "Adding family members", category: "Family", slug: "add-family-member" },
    { id: "4", title: "What to do after vaccination", category: "Health", slug: "after-vaccination" },
    { id: "5", title: "Walk-in check-in process", category: "Check-in", slug: "walk-in-checkin" },
    { id: "6", title: "Reporting side effects", category: "Health", slug: "report-side-effects" },
  ];

  const filtered = query
    ? articles.filter((a) => a.title.toLowerCase().includes(query) || a.category.toLowerCase().includes(query))
    : articles;

  return NextResponse.json(filtered);
}
