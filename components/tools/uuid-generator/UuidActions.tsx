import { Button } from "@/components/ui/Button";
import { Icon } from "@/lib/utils";

type UuidActionsProps = {
  count: number;
  onGenerate: () => void;
  onCopy: () => Promise<void>;
  disableCopy: boolean;
};

function getGenerateLabel(count: number) {
  return count === 1 ? "Generate UUID" : `Generate ${count} UUIDs`;
}

export default function UuidActions({
  count,
  onGenerate,
  onCopy,
  disableCopy,
}: UuidActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button onClick={onGenerate}>{getGenerateLabel(count)}</Button>
      <Button variant="secondary" onClick={onCopy} disabled={disableCopy}>
        <Icon name="copy" className="h-3.5 w-3.5" />
        Copy
      </Button>
    </div>
  );
}
