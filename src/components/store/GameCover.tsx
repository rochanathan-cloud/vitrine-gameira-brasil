import type { Game } from "@/data/games";
import { cn } from "@/lib/utils";

export function GameCover({ game, className, size = "text-6xl" }: { game: Game; className?: string; size?: string }) {
  return (
    <div
      aria-hidden
      className={cn("grid place-items-center", size, className)}
      style={{ backgroundImage: `linear-gradient(135deg, ${game.cover.from}, ${game.cover.to})` }}
    >
      <span className="drop-shadow-[0_10px_20px_rgb(0_0_0/0.4)]">{game.cover.emoji}</span>
    </div>
  );
}
