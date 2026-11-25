import CareerClient from "../../../components/career/CareerClient";
import { getSeoMetadataByPath } from "@/lib/seo";

export async function generateMetadata() {
  return getSeoMetadataByPath("/career", {
    title: "Careers at NewTech Steels",
    description: "Explore career opportunities at NewTech Steels.",
  });
}

export default function CareerPage() {
  return <CareerClient />;
}
