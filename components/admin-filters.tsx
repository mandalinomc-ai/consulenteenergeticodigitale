import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Props = {
  defaultProvincia?: string;
  defaultMin?: string;
  defaultTipo?: string;
};

export function AdminFilters({
  defaultProvincia = "",
  defaultMin = "",
  defaultTipo = "all",
}: Props) {
  return (
    <form
      className="mb-6 grid gap-4 rounded-xl border border-white/10 bg-slate-900/40 p-4 md:grid-cols-4"
      method="get"
    >
      <div className="space-y-2">
        <Label htmlFor="provincia">Provincia</Label>
        <Input
          id="provincia"
          name="provincia"
          defaultValue={defaultProvincia}
          placeholder="Filtra"
          className="bg-slate-950/80"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="minRisparmio">Risparmio minimo €</Label>
        <Input
          id="minRisparmio"
          name="minRisparmio"
          type="number"
          step="0.01"
          defaultValue={defaultMin}
          placeholder="es. 100"
          className="bg-slate-950/80"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="tipoUtenza">Tipo utenza</Label>
        <select
          id="tipoUtenza"
          name="tipoUtenza"
          defaultValue={defaultTipo}
          className="flex h-9 w-full rounded-md border border-input bg-slate-950/80 px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
        >
          <option value="all">Tutti</option>
          <option value="domestica">Domestica</option>
          <option value="business">Business</option>
          <option value="condominio">Condominio</option>
        </select>
      </div>
      <div className="flex items-end gap-2">
        <Button type="submit" className="w-full">
          Applica filtri
        </Button>
      </div>
    </form>
  );
}
