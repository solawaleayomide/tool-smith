import { Button } from "@/components/ui/Button";
import { Input, inputStyles } from "@/components/ui/Input";
import { cn } from "@/lib/utils";
import type { HeaderRow } from "@/components/tools/api-tester/useApiTester";

type ApiInputProps = {
  headers: HeaderRow[];
  body: string;
  supportsBody: boolean;
  onHeaderChange: (id: string, field: "key" | "value", value: string) => void;
  onHeaderRemove: (id: string) => void;
  onHeaderAdd: () => void;
  onBodyChange: (value: string) => void;
};

export default function ApiInput({
  headers,
  body,
  supportsBody,
  onHeaderChange,
  onHeaderRemove,
  onHeaderAdd,
  onBodyChange,
}: ApiInputProps) {
  return (
    <section className="space-y-3">
      <div className="rounded border border-zinc-800 bg-zinc-950">
        <div className="border-b border-zinc-800 px-3 py-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          Headers
        </div>
        <div className="space-y-2 p-3">
          {headers.map((row) => (
            <div key={row.id} className="grid gap-2">
              <Input
                value={row.key}
                onChange={(event) => onHeaderChange(row.id, "key", event.target.value)}
                placeholder="Header"
              />
              <div className="flex gap-2">
                <Input
                  value={row.value}
                  onChange={(event) => onHeaderChange(row.id, "value", event.target.value)}
                  className="flex-1"
                  placeholder="Value"
                />
                <Button variant="secondary" onClick={() => onHeaderRemove(row.id)}>
                  Remove
                </Button>
              </div>
            </div>
          ))}
          <Button variant="secondary" onClick={onHeaderAdd}>
            Add header
          </Button>
        </div>
      </div>

      <div className="rounded border border-zinc-800 bg-zinc-950">
        <div className="border-b border-zinc-800 px-3 py-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          Body
        </div>
        <div className="p-3">
          <textarea
            value={body}
            onChange={(event) => onBodyChange(event.target.value)}
            disabled={!supportsBody}
            spellCheck={false}
            className={cn(
              inputStyles,
              "min-h-[220px] resize-none font-mono text-[12px]",
              !supportsBody && "opacity-40",
            )}
          />
        </div>
      </div>
    </section>
  );
}
