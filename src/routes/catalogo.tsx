import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Filters, type FilterValues } from "@/components/store/Filters";
import { GameCard } from "@/components/store/GameCard";
import { games, maxPrice } from "@/data/games";

export const Route = createFileRoute("/catalogo")({
  validateSearch: z.object({ q: z.string().optional() }),
  head: () => ({ meta: [{ title: "Catálogo — Arcade Norte" }, { name: "description", content: "Explore e filtre todos os jogos da Arcade Norte." }, { property: "og:title", content: "Catálogo — Arcade Norte" }, { property: "og:description", content: "Explore e filtre todos os jogos." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Catalogo,
});

const empty: FilterValues = { genres: [], platforms: [], maxPrice };

function Catalogo() {
  const { q = "" } = Route.useSearch();
  const [f, setF] = useState<FilterValues>(empty);
  const [sort, setSort] = useState("nome");
  const list = useMemo(() => {
    const t = q.toLowerCase();
    const r = games.filter((g) => g.name.toLowerCase().includes(t) && (!f.genres.length || f.genres.includes(g.genre)) && (!f.platforms.length || g.platforms.some((p) => f.platforms.includes(p))) && g.price <= f.maxPrice);
    const s: Record<string, (a: (typeof r)[number], b: (typeof r)[number]) => number> = { nome: (a, b) => a.name.localeCompare(b.name), menor: (a, b) => a.price - b.price, maior: (a, b) => b.price - a.price, nota: (a, b) => b.rating - a.rating };
    return r.sort(s[sort] ?? s["nome"]);
  }, [q, f, sort]);
  const filters = <Filters value={f} limit={maxPrice} onChange={setF} onReset={() => setF(empty)} />;
  return (
    <main className="mx-auto max-w-7xl px-4 pt-24">
      <h1 className="font-display text-3xl font-black">Catálogo{q && <span className="text-muted-foreground"> · “{q}”</span>}</h1>
      <div className="my-4 flex items-center gap-3">
        <Drawer><DrawerTrigger asChild><Button variant="outline" className="md:hidden"><SlidersHorizontal /> Filtros</Button></DrawerTrigger>
          <DrawerContent><DrawerHeader><DrawerTitle>Filtros</DrawerTitle></DrawerHeader><div className="max-h-[70vh] overflow-auto p-4">{filters}</div></DrawerContent></Drawer>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar" className="ml-auto rounded-md border bg-background px-3 py-2 text-sm">
          <option value="nome">Nome</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option><option value="nota">Melhor nota</option>
        </select>
      </div>
      <div className="grid gap-8 md:grid-cols-[220px_1fr]">
        <aside className="hidden md:block">{filters}</aside>
        {list.length ? <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-5">{list.map((g) => <GameCard key={g.id} game={g} />)}</div>
          : <p className="py-20 text-center text-muted-foreground">🕵️ Nenhum jogo encontrado. Tente outra busca ou limpe os filtros.</p>}
      </div>
    </main>
  );
}
