export default function Header() {
  return (
    <header className="bg-white border-b border-gray-100 py-3">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-1 px-4">
        <h1 className="text-3xl text-center font-title text-primary">
          Site d&apos;annonces BALLOUCHI
        </h1>
        <p className="font-body text-sm text-gray-500">
          Trouvez les meilleures annonces près de chez vous
        </p>
      </div>
    </header>
  );
}