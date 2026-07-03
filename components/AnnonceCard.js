import Link from "next/link";
import Image from "next/image";

export default function AnnonceCard({ annonce }) {
  return (
    <Link
      href={`/annonces/${annonce.id}`}
      className="block bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative w-full h-48">
        <Image
          src={annonce.image}
          alt={annonce.nom}
          fill
          className="object-cover"
        />
        <span className="absolute top-3 right-3 bg-secondary text-white text-xs font-menu px-2 py-1 rounded-full">
          {annonce.categorie}
        </span>
      </div>
      <div className="p-4 flex flex-col items-center text-center gap-2">
        <h3 className="font-title text-lg text-gray-800">{annonce.nom}</h3>
        <p className="font-body text-primary font-semibold">{annonce.prix} DT</p>
        <span className="mt-2 bg-primary text-white text-sm font-menu px-4 py-2 rounded-lg transition-colors duration-300 hover:bg-secondary">
          Voir plus
        </span>
      </div>
    </Link>
  );
}