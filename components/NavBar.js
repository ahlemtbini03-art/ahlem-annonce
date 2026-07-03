import Link from "next/link";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/annonces", label: "Annonces" },
  { href: "/publier", label: "Publier" },
  { href: "/contact", label: "Contact" },
];

export default function NavBar() {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#3498db" />
            <path d="M9 20V13L16 9L23 13V20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 20V16H20V20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-menu font-bold text-lg text-gray-800">BALLOUCHI</span>
        </Link>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 font-menu font-medium text-gray-700">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="transition-colors duration-300 hover:text-primary"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Bouton connexion (non fonctionnel) */}
        <button className="bg-secondary text-white font-menu px-4 py-2 rounded-lg transition-colors duration-300 hover:bg-primary">
          Connexion
        </button>
      </div>
    </nav>
  );
}