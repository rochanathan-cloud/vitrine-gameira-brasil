import { createContext, useContext, useEffect, useReducer, type ReactNode } from "react";
import { getGameById } from "@/data/games";

export type CartState = Record<string, number>;
export type CartAction =
  | { type: "add"; id: string }
  | { type: "set"; id: string; qty: number }
  | { type: "remove"; id: string }
  | { type: "clear" }
  | { type: "load"; state: CartState };

export function cartReducer(state: CartState, a: CartAction): CartState {
  switch (a.type) {
    case "add":
      return { ...state, [a.id]: (state[a.id] ?? 0) + 1 };
    case "set": {
      if (a.qty <= 0) {
        const { [a.id]: _, ...rest } = state;
        return rest;
      }
      return { ...state, [a.id]: Math.min(a.qty, 99) };
    }
    case "remove": {
      const { [a.id]: _, ...rest } = state;
      return rest;
    }
    case "clear":
      return {};
    case "load":
      return a.state;
  }
}

export function cartTotals(state: CartState) {
  let count = 0;
  let total = 0;
  for (const [id, qty] of Object.entries(state)) {
    const g = getGameById(id);
    if (!g) continue;
    count += qty;
    total += g.price * qty;
  }
  return { count, total: Math.round(total * 100) / 100 };
}

const KEY = "arcade-norte-cart";
const Ctx = createContext<{ state: CartState; dispatch: (a: CartAction) => void } | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {});
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) dispatch({ type: "load", state: JSON.parse(raw) as CartState });
    } catch {
      /* ignore bad storage */
    }
  }, []);
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);
  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart fora do CartProvider");
  const items = Object.entries(c.state)
    .map(([id, qty]) => ({ game: getGameById(id), qty }))
    .filter((i): i is { game: NonNullable<typeof i.game>; qty: number } => !!i.game);
  return { ...c, items, ...cartTotals(c.state) };
}
