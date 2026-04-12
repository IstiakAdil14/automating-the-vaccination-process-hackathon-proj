import type { Metadata } from "next";
import FindCentersClient from "./FindCentersClient";

export const metadata: Metadata = {
  title: "Find Centers | VaxCare",
  description: "Discover nearby vaccination centers with real-time slot availability.",
};

export default function FindCentersPage() {
  return <FindCentersClient />;
}
