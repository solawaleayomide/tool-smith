import { inputStyles } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

type JwtInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function JwtInput({ value, onChange }: JwtInputProps) {
  return (
    <div className="space-y-2">
      <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
        Token
      </h2>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        spellCheck={false}
        className={cn(inputStyles, "min-h-[140px] resize-none font-mono text-[12px]")}
        placeholder="Paste a JWT token here"
      />
    </div>
  );
}
