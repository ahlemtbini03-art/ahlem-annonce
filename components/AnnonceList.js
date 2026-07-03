import annonces from "@/data/annonces";
import AnnonceCard from "@/components/AnnonceCard";

export default function AnnonceList() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4 py-10">
      {annonces.map((annonce) => (
        <AnnonceCard key={annonce.id} annonce={annonce} />
      ))}
    </div>
  );
}