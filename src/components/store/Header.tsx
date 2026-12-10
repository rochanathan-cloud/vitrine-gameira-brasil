import { Link, useNavigate } from "@tanstack/react-router";
import { Gamepad2, Search, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { formatBRL } from "@/data/games";
import { useCart } from "@/context/cart";
import { CartLine } from "./CartLine";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const { items, count, total } = useCart();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        <Link to="/" className="flex shrink-0 items-center gap-2 font-display text-lg font-black tracking-tight">
          <Gamepad2 className="size-6 text-neon" /> <span className="hidden sm:inline">Arcade<span className="text-primary">Norte</span></span>
        </Link>
        <Link to="/catalogo" className="hidden text-sm font-medium text-muted-foreground hover:text-foreground md:block">Catálogo</Link>
        <form
          role="search"
          className="relative ml-auto w-full max-w-md"
          onSubmit={(e) => { e.preventDefault(); void navigate({ to: "/catalogo", search: { q: q.trim() || undefined } }); }}
        >
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar jogos..." aria-label="Buscar jogos" className="rounded-full pl-9" />
        </form>
        <ThemeToggle />
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="relative shrink-0" aria-label={`Abrir carrinho, ${count} itens`}>
              <ShoppingCart />
              {count > 0 && <span className="absolute -right-2 -top-2 grid min-w-5 place-items-center rounded-full bg-neon px-1 text-xs font-bold text-neon-foreground animate-in zoom-in">{count}</span>}
            </Button>
          </SheetTrigger>
          <SheetContent className="flex flex-col">
            <SheetHeader><SheetTitle>Seu carrinho</SheetTitle></SheetHeader>
            {items.length === 0 ? (
              <div className="grid flex-1 place-items-center text-center text-muted-foreground"><div><p className="text-5xl">🛒</p><p className="mt-2">Seu carrinho está vazio.</p></div></div>
            ) : (
              <ul className="flex-1 space-y-4 overflow-auto px-4">{items.map((i) => <CartLine key={i.game.id} game={i.game} qty={i.qty} />)}</ul>
            )}
            <div className="space-y-3 border-t p-4">
              <div className="flex justify-between font-bold"><span>Total</span><span>{formatBRL(total)}</span></div>
              <Button asChild className="w-full" onClick={() => setOpen(false)}><Link to="/carrinho">Ver carrinho</Link></Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
