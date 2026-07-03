"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  name: yup.string().required("Le nom est obligatoire").min(4, "Le nom doit contenir au moins 4 caractères"),
  email: yup.string().email("Email invalide").required("Email obligatoire"),
  telephone: yup.string().required("Numéro de téléphone obligatoire").length(8, "Le numéro doit contenir exactement 8 chiffres"),
  message: yup.string().required("Message est obligatoire").max(30, "Le message ne doit pas dépasser 30 caractères"),
});

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = (data) => {
    console.log("Formulaire de contact :", data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-4 w-full max-w-md">
      <div className="flex flex-col gap-1">
        <label className="font-menu text-sm text-gray-700">Nom</label>
        <input {...register("name")} className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Votre nom" />
        {errors.name && <span className="text-secondary text-xs">{errors.name.message}</span>}
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-menu text-sm text-gray-700">Email</label>
        <input {...register("email")} className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="votre@email.com" />
        {errors.email && <span className="text-secondary text-xs">{errors.email.message}</span>}
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-menu text-sm text-gray-700">Téléphone</label>
        <input {...register("telephone")} className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="12345678" />
        {errors.telephone && <span className="text-secondary text-xs">{errors.telephone.message}</span>}
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-menu text-sm text-gray-700">Message</label>
        <textarea {...register("message")} rows={3} className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Votre message" />
        {errors.message && <span className="text-secondary text-xs">{errors.message.message}</span>}
      </div>

      <button type="submit" className="bg-primary text-white font-menu px-4 py-2 rounded-lg transition-colors duration-300 hover:bg-secondary">
        Envoyer
      </button>

      {isSubmitSuccessful && <p className="text-green-600 text-sm text-center">Message envoyé avec succès !</p>}
    </form>
  );
}