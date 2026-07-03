"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  nom: yup.string().required("Le nom est obligatoire").min(4, "Le nom doit contenir au moins 4 caractères"),
  image: yup.string().required("L'image est obligatoire"),
  prix: yup.string().required("Numéro de téléphone obligatoire").length(8, "Le prix doit contenir exactement 8 chiffres"),
  description: yup.string().required("Message est obligatoire").max(30, "La description ne doit pas dépasser 30 caractères"),
  categorie: yup.string().required("La catégorie est obligatoire"),
});

export default function AnnonceForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = (data) => {
    console.log("Nouvelle annonce :", data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-4 w-full max-w-md mx-auto my-10">
      <h2 className="font-title text-2xl text-primary text-center">Publier une annonce</h2>

      <div className="flex flex-col gap-1">
        <label className="font-menu text-sm text-gray-700">Nom</label>
        <input {...register("nom")} className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Nom de l'annonce" />
        {errors.nom && <span className="text-secondary text-xs">{errors.nom.message}</span>}
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-menu text-sm text-gray-700">Image (URL)</label>
        <input {...register("image")} className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="https://..." />
        {errors.image && <span className="text-secondary text-xs">{errors.image.message}</span>}
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-menu text-sm text-gray-700">Prix</label>
        <input {...register("prix")} className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="12345678" />
        {errors.prix && <span className="text-secondary text-xs">{errors.prix.message}</span>}
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-menu text-sm text-gray-700">Description</label>
        <textarea {...register("description")} rows={3} className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Description courte" />
        {errors.description && <span className="text-secondary text-xs">{errors.description.message}</span>}
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-menu text-sm text-gray-700">Catégorie</label>
        <input {...register("categorie")} className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Ex : Immobilier, Véhicules..." />
        {errors.categorie && <span className="text-secondary text-xs">{errors.categorie.message}</span>}
      </div>

      <button type="submit" className="bg-primary text-white font-menu px-4 py-2 rounded-lg transition-colors duration-300 hover:bg-secondary">
        Publier
      </button>

      {isSubmitSuccessful && <p className="text-green-600 text-sm text-center">Annonce publiée avec succès !</p>}
    </form>
  );
}