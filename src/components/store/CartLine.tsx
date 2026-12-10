import { Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatBRL, type Game } from "@/data/games";
import { useCart } from "@/context/cart";
import { GameCover } from "./GameCover";

export function CartLine({ game, qty }: { game: Game; qty: number }) {
  const { dispatch } = useCart();
  return (
    <li className="grid grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-3 animate-in fade-in slide-in-from-right-4">
      <GameCover game={game} size="text-2xl" className="size-14 rounded-xl" />
      <div className="min-w-0">
        <p className="truncate font-semibold">{game.name}</p>
        <div className="mt-1 flex items-center gap-1">
          <Button variant="outline" size="icon" className="size-7" aria-label={`Diminuir quantidade de ${game.name}`} onClick={() => dispatch({ type: "set", id: game.id, qty: qty - 1 })}><Minus /></Button>
          <span className="w-6 text-center text-sm" aria-live="polite">{qty}</span>
          <Button variant="outline" size="icon" className="size-7" aria-label={`Aumentar quantidade de ${game.name}`} onClick={() => dispatch({ type: "set", id: game.id, qty: qty + 1 })}><Plus /></Button>
        </div>
      </div>
      <div className="flex flex-col items-end gap-1">
        <span className="text-sm font-bold">{formatBRL(game.price * qty)}</span>
        <Button variant="ghost" size="icon" className="size-7" aria-label={`Remover ${game.name}`} onClick={() => { dispatch({ type: "remove", id: game.id }); toast(`${game.name} foi removido do carrinho`); }}><Trash2 /></Button>
      </div>
    </li>
  );
}
