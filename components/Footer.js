import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-sm">BALLOUCHI &copy; 2025</p>
        <Link
          href="/contact"
          className="text-sm transition-colors duration-300 hover:text-primary"
        >
          Contactez-nous
        </Link>
      </div>
    </footer>
  );
}