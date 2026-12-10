import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { formatBRL, genres, platforms } from "@/data/games";

export interface FilterValues { genres: string[]; platforms: string[]; maxPrice: number }

export function Filters({ value, limit, onChange, onReset }: { value: FilterValues; limit: number; onChange: (v: FilterValues) => void; onReset: () => void }) {
  const toggle = (list: string[], x: string) => (list.includes(x) ? list.filter((i) => i !== x) : [...list, x]);
  return (
    <div className="space-y-6">
      <fieldset className="space-y-2">
        <legend className="mb-2 font-display font-bold">Gênero</legend>
        {genres.map((g) => (
          <div key={g} className="flex items-center gap-2">
            <Checkbox id={`g-${g}`} checked={value.genres.includes(g)} onCheckedChange={() => onChange({ ...value, genres: toggle(value.genres, g) })} />
            <Label htmlFor={`g-${g}`}>{g}</Label>
          </div>
        ))}
      </fieldset>
      <fieldset className="space-y-2">
        <legend className="mb-2 font-display font-bold">Plataforma</legend>
        {platforms.map((p) => (
          <div key={p} className="flex items-center gap-2">
            <Checkbox id={`p-${p}`} checked={value.platforms.includes(p)} onCheckedChange={() => onChange({ ...value, platforms: toggle(value.platforms, p) })} />
            <Label htmlFor={`p-${p}`}>{p}</Label>
          </div>
        ))}
      </fieldset>
      <div className="space-y-3">
        <p className="font-display font-bold">Preço até {formatBRL(value.maxPrice)}</p>
        <Slider min={0} max={limit} step={10} value={[value.maxPrice]} onValueChange={(v) => onChange({ ...value, maxPrice: v[0] ?? limit })} aria-label="Preço máximo" />
      </div>
      <Button variant="outline" className="w-full" onClick={onReset}>Limpar filtros</Button>
    </div>
  );
}
