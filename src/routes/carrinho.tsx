import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CartLine } from "@/components/store/CartLine";
import { useCart } from "@/context/cart";
import { formatBRL } from "@/data/games";

export const Route = createFileRoute("/carrinho")({
  head: () => ({ meta: [{ title: "Carrinho — Arcade Norte" }, { name: "description", content: "Revise os jogos no seu carrinho." }, { property: "og:title", content: "Carrinho — Arcade Norte" }, { property: "og:description", content: "Revise os jogos no seu carrinho." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Carrinho,
});

function Carrinho() {
  const { items, total, dispatch } = useCart();
  const [done, setDone] = useState(false);
  if (done) return <main className="grid min-h-[70vh] place-items-center px-4 pt-24 text-center"><div><p className="text-6xl">🎉</p><h1 className="mt-4 font-display text-3xl font-black">Compra realizada!</h1><p className="mt-2 text-muted-foreground">Seus jogos já estão a caminho (simulação).</p><Button asChild className="mt-6"><Link to="/catalogo">Continuar comprando</Link></Button></div></main>;
  return (
    <main className="mx-auto max-w-3xl px-4 pt-24">
      <h1 className="mb-6 font-display text-3xl font-black">Seu carrinho</h1>
      {items.length === 0 ? <div className="py-16 text-center text-muted-foreground"><p className="text-5xl">🛒</p><p className="mt-2">Seu carrinho está vazio.</p><Button asChild className="mt-6"><Link to="/catalogo">Explorar jogos</Link></Button></div> : (
        <>
          <ul className="space-y-4">{items.map((i) => <CartLine key={i.game.id} game={i.game} qty={i.qty} />)}</ul>
          <div className="mt-8 flex items-center justify-between border-t pt-6"><span className="text-lg">Total: <strong>{formatBRL(total)}</strong></span>
            <Button size="lg" onClick={() => { dispatch({ type: "clear" }); setDone(true); }}>Finalizar compra</Button></div>
        </>
      )}
    </main>
  );
}
