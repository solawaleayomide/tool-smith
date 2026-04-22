import { Button } from "@/components/ui/Button";
import { Icon } from "@/lib/utils";

type PasswordActionsProps = {
  onGenerate: () => void;
  onCopy: () => Promise<void>;
  disableCopy: boolean;
};

export default function PasswordActions({
  onGenerate,
  onCopy,
  disableCopy,
}: PasswordActionsProps) {
  return (
    <>
      <Button onClick={onGenerate}>Generate</Button>
      <Button variant="secondary" onClick={onCopy} disabled={disableCopy}>
        <Icon name="copy" className="h-3.5 w-3.5" />
        Copy
      </Button>
    </>
  );
}
