type JwtOutputProps = {
  header: string;
  payload: string;
};

function OutputBlock({
  title,
  value,
  emptyText,
}: {
  title: string;
  value: string;
  emptyText: string;
}) {
  return (
    <section className="space-y-2">
      <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
        {title}
      </h2>
      <div className="min-h-[300px] rounded border border-zinc-800 bg-zinc-950">
        {value ? (
          <pre className="overflow-auto p-3 font-mono text-[12px] leading-6 text-zinc-100">
            {value}
          </pre>
        ) : (
          <div className="flex min-h-[298px] items-center justify-center p-3 text-xs text-zinc-600">
            {emptyText}
          </div>
        )}
      </div>
    </section>
  );
}

export default function JwtOutput({ header, payload }: JwtOutputProps) {
  return (
    <div className="grid gap-3 xl:grid-cols-2">
      <OutputBlock
        title="Header"
        value={header}
        emptyText="Decode a token to inspect the header."
      />
      <OutputBlock
        title="Payload"
        value={payload}
        emptyText="Decode a token to inspect the payload."
      />
    </div>
  );
}
