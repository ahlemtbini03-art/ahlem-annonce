import { notFound } from "next/navigation";
import annonces from "@/data/annonces";
import DetailsAnnonceCard from "@/components/DetailsAnnonceCard";

export function generateStaticParams() {
  return annonces.map((annonce) => ({ id: String(annonce.id) }));
}

export default function AnnonceDetailsPage({ params }) {
  const annonce = annonces.find((a) => String(a.id) === params.id);

  if (!annonce) {
    notFound();
  }

  return <DetailsAnnonceCard annonce={annonce} />;
}