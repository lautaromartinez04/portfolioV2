import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[65vh] w-[min(90%,74rem)] flex-col items-center justify-center text-center">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
        Error 404
      </p>
      <h1 className="mt-3 font-serif text-5xl text-[var(--text)] md:text-7xl">
        Página fuera de órbita
      </h1>
      <p className="mt-4 max-w-md text-sm text-[var(--muted)]">
        El proyecto o sección que buscás no existe o cambió de dirección.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--accent-bright)] px-6 py-3 text-sm font-semibold text-[#050a18] transition-colors hover:bg-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al inicio
      </Link>
    </main>
  );
}
