import { Link } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatBRL, type Game } from "@/data/games";
import { useCart } from "@/context/cart";
import { GameCover } from "./GameCover";
import { Stars } from "./Stars";

export function GameCard({ game }: { game: Game }) {
  const { dispatch } = useCart();
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-glow">
      <Link to="/jogo/$id" params={{ id: game.id }} className="relative block overflow-hidden focus-visible:outline-2 focus-visible:outline-ring" aria-label={`Ver detalhes de ${game.name}`}>
        <GameCover game={game} className="aspect-[4/3] transition duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-background/80 px-2.5 py-0.5 text-xs font-medium backdrop-blur">{game.genre}</span>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="truncate font-display text-base font-bold">{game.name}</h3>
        <Stars rating={game.rating} />
        <p className="text-xs text-muted-foreground">{game.platforms.join(" · ")}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="font-display text-lg font-bold">{formatBRL(game.price)}</span>
          <Button
            size="icon"
            aria-label={`Adicionar ${game.name} ao carrinho`}
            onClick={() => {
              dispatch({ type: "add", id: game.id });
              toast.success(`${game.name} foi adicionado ao carrinho`);
            }}
          >
            <ShoppingCart />
          </Button>
        </div>
      </div>
    </article>
  );
}
