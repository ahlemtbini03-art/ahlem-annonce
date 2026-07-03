import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact | Site d'annonces BALLOUCHI",
};

export default function ContactPage() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
      <ContactForm />

      <div className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-4">
        <h2 className="font-title text-2xl text-primary">Nos coordonnées</h2>
        <div className="relative w-full h-40 rounded-lg overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=600&auto=format&fit=crop"
            alt="Nos bureaux"
            className="w-full h-full object-cover"
          />
        </div>
        <p className="font-body text-gray-700">
          <span className="font-menu font-semibold">Adresse : </span>15 Avenue Habib Bourguiba, Tunis, Tunisie
        </p>
        <p className="font-body text-gray-700">
          <span className="font-menu font-semibold">Téléphone : </span>+216 71 000 000
        </p>
        <p className="font-body text-gray-700">
          <span className="font-menu font-semibold">Email : </span>contact@ballouchi-annonces.tn
        </p>
      </div>
    </section>
  );
}