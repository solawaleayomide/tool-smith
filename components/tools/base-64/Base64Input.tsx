import type { Base64Mode } from "@/lib/base64Utils";
import { inputStyles } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

type Base64InputProps = {
  value: string;
  mode: Base64Mode;
  onChange: (value: string) => void;
};

export default function Base64Input({
  value,
  mode,
  onChange,
}: Base64InputProps) {
  return (
    <section className="space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          Input
        </h2>
        <span className="font-mono text-xs text-zinc-600">
          {mode === "decode" ? "encoded.txt" : "plain.txt"}
        </span>
      </div>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        spellCheck={false}
        placeholder="Paste text or Base64 here..."
        className={cn(inputStyles, "min-h-[420px] resize-none font-mono text-[12px]")}
      />
    </section>
  );
}
