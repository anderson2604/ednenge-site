import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white sticky top-0 z-30 border-b">
      <div className="max-w-6xl mx-auto px-6 py-2 flex items-center justify-between">

        {/* Logo maior visualmente, mas sem aumentar altura do header */}
        <Link href="/" className="flex items-center">
          <img
            src="/logo.png"
            alt="EdnEngE"
            className="h-10 w-auto md:h-12"
          />
        </Link>

        {/* Menu Desktop */}
        <nav className="hidden md:flex gap-6 text-gray-700 font-medium">
          <Link href="#servicos" className="hover:text-primary transition">
            Serviços
          </Link>
          <Link href="#sobre" className="hover:text-primary transition">
            Sobre
          </Link>
          <Link href="#contato" className="hover:text-primary transition">
            Contato
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden px-3 py-2 border rounded text-sm"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
      </div>

      {/* Menu mobile dropdown */}
      {open && (
        <div className="md:hidden bg-white shadow-lg border-t">
          <nav className="flex flex-col px-6 py-3 gap-3 text-gray-700 font-medium">
            <Link href="/servicos" onClick={() => setOpen(false)}>
              Serviços
            </Link>
            <Link href="/sobre" onClick={() => setOpen(false)}>
              Sobre
            </Link>
            <Link href="/contato" onClick={() => setOpen(false)}>
              Contato
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
