import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { GameCard } from "@/components/store/GameCard";
import { GameCover } from "@/components/store/GameCover";
import { games } from "@/data/games";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Arcade Norte — Loja de jogos" }, { name: "description", content: "Explore jogos, filtre por gênero e plataforma e monte seu carrinho." }, { property: "og:title", content: "Arcade Norte — Loja de jogos" }, { property: "og:description", content: "Explore jogos e monte seu carrinho." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Index,
});

function Index() {
  const featured = games[0]!;
  const top = [...games].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const novos = [...games].sort((a, b) => b.releaseDate.localeCompare(a.releaseDate)).slice(0, 4);
  return (
    <main className="mx-auto max-w-7xl px-4 pt-24">
      <section className="grid items-center gap-8 overflow-hidden rounded-3xl border bg-card p-8 md:grid-cols-2 md:p-12">
        <div>
          <p className="font-medium text-neon">Destaque da semana</p>
          <h1 className="mt-2 font-display text-4xl font-black md:text-6xl">{featured.name}</h1>
          <p className="mt-4 text-muted-foreground">{featured.description}</p>
          <div className="mt-6 flex gap-3"><Button asChild size="lg"><Link to="/jogo/$id" params={{ id: featured.id }}>Ver jogo</Link></Button><Button asChild size="lg" variant="outline"><Link to="/catalogo">Catálogo</Link></Button></div>
        </div>
        <GameCover game={featured} size="text-9xl" className="aspect-square rounded-2xl shadow-glow" />
      </section>
      {[{ t: "Mais bem avaliados", l: top }, { t: "Lançamentos", l: novos }].map((s) => (
        <section key={s.t} className="mt-14">
          <h2 className="mb-5 font-display text-2xl font-black">{s.t}</h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-5">{s.l.map((g) => <GameCard key={g.id} game={g} />)}</div>
        </section>
      ))}
    </main>
  );
}
