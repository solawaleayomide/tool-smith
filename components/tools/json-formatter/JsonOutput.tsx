type JsonOutputProps = {
  output: string;
  error: string | null;
};

export default function JsonOutput({ output, error }: JsonOutputProps) {
  return (
    <section className="space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          Output
        </h2>
        <span className="font-mono text-xs text-zinc-600">formatted.json</span>
      </div>
      <div className="min-h-[420px] rounded border border-zinc-800 bg-zinc-950">
        {output ? (
          <pre className="h-full overflow-auto p-3 font-mono text-[12px] leading-6 text-zinc-100">
            {output}
          </pre>
        ) : (
          <div className="flex min-h-[418px] items-center justify-center p-3 text-xs text-zinc-600">
            {error ?? "Formatted output will appear here."}
          </div>
        )}
      </div>
    </section>
  );
}
