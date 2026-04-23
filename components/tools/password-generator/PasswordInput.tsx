import type { PasswordOptions } from "@/lib/passwordGeneratorUtils";

type PasswordInputProps = {
  options: PasswordOptions;
  strength: string;
  onLengthChange: (length: number) => void;
  onOptionChange: (
    key: "uppercase" | "lowercase" | "numbers" | "symbols",
    value: boolean,
  ) => void;
};

export default function PasswordInput({
  options,
  strength,
  onLengthChange,
  onOptionChange,
}: PasswordInputProps) {
  return (
    <div className="grid gap-4 xl:grid-cols-[280px_minmax(0,1fr)]">
      <section className="rounded border border-zinc-800 bg-zinc-950 p-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              Length
            </span>
            <span className="font-mono text-xs text-zinc-400">{options.length}</span>
          </div>
          <input
            type="range"
            min={8}
            max={32}
            value={options.length}
            onChange={(event) => onLengthChange(Number(event.target.value))}
            className="w-full accent-white"
          />
          <div className="font-mono text-xs text-zinc-500">Strength: {strength}</div>
        </div>
      </section>

      <section className="grid gap-2 sm:grid-cols-2">
        {(
          [
            ["uppercase", "Uppercase"],
            ["lowercase", "Lowercase"],
            ["numbers", "Numbers"],
            ["symbols", "Symbols"],
          ] as const
        ).map(([key, label]) => (
          <label
            key={key}
            className="flex items-center gap-2 rounded border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-300"
          >
            <input
              type="checkbox"
              checked={options[key]}
              onChange={(event) => onOptionChange(key, event.target.checked)}
              className="h-3.5 w-3.5 accent-white"
            />
            <span>{label}</span>
          </label>
        ))}
      </section>
    </div>
  );
}
