import { Input } from "@/components/ui/Input";

type UuidInputProps = {
  count: number;
  onCountChange: (count: number) => void;
};

const presets = [1, 5, 10, 25, 30, 35, 40, 45];

export default function UuidInput({ count, onCountChange }: UuidInputProps) {
  return (
    <section className="grid gap-4 xl:grid-cols-[280px_minmax(0,1fr)]">
      <div className="rounded border border-zinc-800 bg-zinc-950 p-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              Quantity
            </span>
            <span className="font-mono text-xs text-zinc-400">v4</span>
          </div>
          <Input
            type="number"
            min={1}
            max={100}
            value={count}
            onChange={(event) => onCountChange(Number(event.target.value))}
            className="font-mono"
          />
          <p className="text-xs text-zinc-500">
            Generate one UUID or a full batch up to 100 at once.
          </p>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-4">
        {presets.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => onCountChange(preset)}
            className="rounded border border-zinc-800 bg-zinc-950 px-3 py-2 text-left text-sm text-zinc-300 hover:border-zinc-700 hover:text-white"
          >
            {preset} {preset === 1 ? "UUID" : "UUIDs"}
          </button>
        ))}
      </div>
    </section>
  );
}
