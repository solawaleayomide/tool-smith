import { inputStyles } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

type JsonInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function JsonInput({ value, onChange }: JsonInputProps) {
  return (
    <section className="space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          Input
        </h2>
        <span className="font-mono text-xs text-zinc-600">raw.json</span>
      </div>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        spellCheck={false}
        className={cn(inputStyles, "min-h-[420px] resize-none font-mono text-[12px]")}
      />
    </section>
  );
}
