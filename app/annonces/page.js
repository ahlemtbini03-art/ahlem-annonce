import AnnonceList from "@/components/AnnonceList";

export const metadata = {
  title: "Annonces | Site d'annonces BALLOUCHI",
};

export default function AnnoncesPage() {
  return (
    <section>
      <h2 className="font-title text-3xl text-center text-primary pt-10">
        Toutes les annonces
      </h2>
      <AnnonceList />
    </section>
  );
}