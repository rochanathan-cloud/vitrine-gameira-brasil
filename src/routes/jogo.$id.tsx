import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { GameCover } from "@/components/store/GameCover";
import { Stars } from "@/components/store/Stars";
import { useCart } from "@/context/cart";
import { formatBRL, getGameById } from "@/data/games";

export const Route = createFileRoute("/jogo/$id")({
  loader: ({ params }) => { const game = getGameById(params.id); if (!game) throw notFound(); return { game }; },
  head: ({ loaderData }) => ({ meta: loaderData ? [{ title: `${loaderData.game.name} — Arcade Norte` }, { name: "description", content: loaderData.game.description }, { property: "og:title", content: loaderData.game.name }, { property: "og:description", content: loaderData.game.description }, { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary" }] : [{ title: "Jogo — Arcade Norte" }, { name: "robots", content: "noindex" }] }),
  errorComponent: () => <p className="pt-32 text-center">Não foi possível carregar o jogo.</p>,
  notFoundComponent: () => <div className="pt-32 text-center"><p>Jogo não encontrado.</p><Link to="/catalogo" className="text-primary underline">Voltar ao catálogo</Link></div>,
  component: Jogo,
});

function Jogo() {
  const { game } = Route.useLoaderData();
  const { dispatch } = useCart();
  return (
    <main className="mx-auto max-w-5xl px-4 pt-24">
      <GameCover game={game} size="text-9xl" className="aspect-[16/7] rounded-3xl" />
      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_280px]">
        <div className="space-y-4">
          <h1 className="font-display text-4xl font-black">{game.name}</h1>
          <Stars rating={game.rating} />
          <p className="text-muted-foreground">{game.genre} · {game.platforms.join(", ")}</p>
          <p>{game.description}</p>
          <h2 className="pt-4 font-display text-xl font-bold">Requisitos (PC)</h2>
          <p><strong>Mínimo:</strong> {game.requirements.minimum}</p>
          <p><strong>Recomendado:</strong> {game.requirements.recommended}</p>
        </div>
        <div className="h-fit space-y-4 rounded-2xl border bg-card p-6">
          <p className="font-display text-3xl font-black">{formatBRL(game.price)}</p>
          <Button className="w-full" onClick={() => { dispatch({ type: "add", id: game.id }); toast.success(`${game.name} foi adicionado ao carrinho`); }}>Adicionar ao carrinho</Button>
        </div>
      </div>
    </main>
  );
}
