import { Button } from "@/components/ui/Button";
import type { Base64Mode } from "@/lib/base64Utils";
import { Icon } from "@/lib/utils";

type Base64ActionsProps = {
  mode: Base64Mode;
  onModeChange: (mode: Base64Mode) => void;
  onSwap: () => void;
  onCopy: () => Promise<void>;
  disableOutputActions: boolean;
};

const modeOptions: Array<{ value: Base64Mode; label: string }> = [
  { value: "auto", label: "Auto" },
  { value: "encode", label: "Encode" },
  { value: "decode", label: "Decode" },
];

export default function Base64Actions({
  mode,
  onModeChange,
  onSwap,
  onCopy,
  disableOutputActions,
}: Base64ActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {modeOptions.map((option) => (
        <Button
          key={option.value}
          variant={mode === option.value ? "primary" : "secondary"}
          onClick={() => onModeChange(option.value)}
        >
          {option.label}
        </Button>
      ))}
      <Button
        variant="secondary"
        onClick={onSwap}
        disabled={disableOutputActions}
      >
        Swap
      </Button>
      <Button
        variant="secondary"
        onClick={onCopy}
        disabled={disableOutputActions}
      >
        <Icon name="copy" className="h-3.5 w-3.5" />
        Copy
      </Button>
    </div>
  );
}
