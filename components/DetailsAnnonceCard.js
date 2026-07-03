"use client";

import Image from "next/image";

export default function DetailsAnnonceCard({ annonce }) {
  const handleCommander = () => {
    alert("Commande confirmée");
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md overflow-hidden my-10">
      <div className="relative w-full h-80">
        <Image
          src={annonce.image}
          alt={annonce.nom}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-6 flex flex-col gap-3">
        <span className="self-start bg-secondary text-white text-xs font-menu px-2 py-1 rounded-full">
          {annonce.categorie}
        </span>
        <h1 className="font-title text-3xl text-gray-800">{annonce.nom}</h1>
        <p className="font-body text-gray-600">{annonce.description}</p>
        <p className="font-body text-primary text-2xl font-semibold">
          {annonce.prix} DT
        </p>
        <button
          onClick={handleCommander}
          className="mt-4 self-start bg-primary text-white font-menu px-6 py-3 rounded-lg transition-colors duration-300 hover:bg-secondary"
        >
          Commander
        </button>
      </div>
    </div>
  );
}