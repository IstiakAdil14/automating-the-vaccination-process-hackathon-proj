import type { Metadata } from "next";
import BookClient from "./BookClient";

export const metadata: Metadata = {
  title: "Book COVID Vaccination Appointment — VaxEPI Citizen Portal",
  description: "Find nearby vaccination centers and book available slots.",
};

export default function BookPage() {
  return <BookClient />;
}
