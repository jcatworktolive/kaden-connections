import Link from "next/link";
export default function Header() {
  return (
    <header className="bg-navyDark/70 sticky top-0 z-50 backdrop-blur border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <img src="/logo.png" alt="Kaden Connections" className="h-8 w-8" />
          <span className="font-semibold tracking-wide">Kaden Connections</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/services" className="no-underline">Services</Link>
          <Link href="/guides" className="no-underline">Guides</Link>
          <Link href="/about" className="no-underline">About</Link>
          <Link href="/contact" className="no-underline">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
