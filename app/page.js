import Link from "next/link";

export default function HomePage() {
  return (
    <section
      className="relative bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&auto=format&fit=crop')",
      }}
    >
      <div className="bg-black/50">
        <div className="max-w-4xl mx-auto px-6 py-32 flex flex-col items-center text-center gap-6">
          <h2 className="font-title text-4xl md:text-5xl text-white">
            Trouvez ou publiez votre prochaine annonce
          </h2>
          <p className="font-body text-white/90 max-w-xl">
            Achetez, vendez et publiez vos annonces facilement, partout en Tunisie.
          </p>
          <div className="flex gap-4 mt-4">
            <Link
              href="/annonces"
              className="bg-primary text-white font-menu px-6 py-3 rounded-lg transition-colors duration-300 hover:bg-secondary"
            >
              Annonces
            </Link>
            <Link
              href="/publier"
              className="bg-secondary text-white font-menu px-6 py-3 rounded-lg transition-colors duration-300 hover:bg-primary"
            >
              Publier
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}