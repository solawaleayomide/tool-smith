import { Button } from "@/components/ui/Button";
import { Icon } from "@/lib/utils";

type JsonActionsProps = {
  onFormat: () => void;
  onMinify: () => void;
  onCopy: () => Promise<void>;
  disableCopy: boolean;
};

export default function JsonActions({
  onFormat,
  onMinify,
  onCopy,
  disableCopy,
}: JsonActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button onClick={onFormat}>Format</Button>
      <Button variant="secondary" onClick={onMinify}>
        Minify
      </Button>
      <Button variant="secondary" onClick={onCopy} disabled={disableCopy}>
        <Icon name="copy" className="h-3.5 w-3.5" />
        Copy
      </Button>
    </div>
  );
}
