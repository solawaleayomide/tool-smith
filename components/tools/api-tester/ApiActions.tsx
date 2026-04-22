import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Icon } from "@/lib/utils";
import type { HttpMethod } from "@/components/tools/api-tester/useApiTester";

type ApiActionsProps = {
  method: HttpMethod;
  url: string;
  loading: boolean;
  onMethodChange: (value: HttpMethod) => void;
  onUrlChange: (value: string) => void;
  onSend: () => Promise<void>;
};

export default function ApiActions({
  method,
  url,
  loading,
  onMethodChange,
  onUrlChange,
  onSend,
}: ApiActionsProps) {
  return (
    <div className="grid gap-3 lg:grid-cols-[96px_minmax(0,1fr)_auto]">
      <select
        value={method}
        onChange={(event) => onMethodChange(event.target.value as HttpMethod)}
        className="h-9 w-full rounded border border-zinc-800 bg-zinc-950 px-3 text-sm text-zinc-100 outline-none focus:border-zinc-600"
      >
        <option>GET</option>
        <option>POST</option>
        <option>PUT</option>
        <option>DELETE</option>
      </select>
      <Input
        value={url}
        onChange={(event) => onUrlChange(event.target.value)}
        placeholder="https://api.example.com"
      />
      <Button onClick={onSend} disabled={loading || !url.trim()}>
        <Icon name="send" className="h-3.5 w-3.5" />
        {loading ? "Sending" : "Send"}
      </Button>
    </div>
  );
}
