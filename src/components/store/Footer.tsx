import { Link } from "@tanstack/react-router";
import { Gamepad2, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 font-display text-lg font-black"><Gamepad2 className="size-5 text-neon" /> Arcade Norte</p>
          <p className="mt-2 text-sm text-muted-foreground">Sua loja de jogos. Preços e jogos fictícios para demonstração.</p>
        </div>
        <nav aria-label="Links do rodapé" className="flex flex-col gap-2 text-sm">
          <Link to="/" className="hover:text-primary">Início</Link>
          <Link to="/catalogo" className="hover:text-primary">Catálogo</Link>
          <Link to="/carrinho" className="hover:text-primary">Carrinho</Link>
        </nav>
        <div className="flex gap-3">
          {[{ I: Instagram, n: "Instagram" }, { I: Twitter, n: "X (Twitter)" }, { I: Youtube, n: "YouTube" }].map(({ I, n }) => (
            <a key={n} href="#" aria-label={n} className="grid size-10 place-items-center rounded-full border hover:border-primary hover:text-primary"><I className="size-4" /></a>
          ))}
        </div>
      </div>
      <p className="pb-6 text-center text-xs text-muted-foreground">© 2026 Arcade Norte</p>
    </footer>
  );
}
