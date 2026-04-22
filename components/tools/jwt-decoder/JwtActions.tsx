import { Button } from "@/components/ui/Button";

type JwtActionsProps = {
  onDecode: () => void;
  onLoadSample: () => void;
  disableDecode: boolean;
};

export default function JwtActions({
  onDecode,
  onLoadSample,
  disableDecode,
}: JwtActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button onClick={onDecode} disabled={disableDecode}>
        Decode
      </Button>
      <Button variant="secondary" onClick={onLoadSample}>
        Load sample
      </Button>
    </div>
  );
}
