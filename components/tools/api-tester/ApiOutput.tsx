import type { ResponseState } from "@/components/tools/api-tester/useApiTester";

type ApiOutputProps = {
  response: ResponseState | null;
  error: string | null;
};

export default function ApiOutput({ response, error }: ApiOutputProps) {
  return (
    <section className="space-y-3">
      <div className="rounded border border-zinc-800 bg-zinc-950">
        <div className="border-b border-zinc-800 px-3 py-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          Response
        </div>
        <div className="min-h-[420px] p-3">
          {error ? (
            <div className="font-mono text-xs text-zinc-400">Error: {error}</div>
          ) : response ? (
            <pre className="overflow-auto font-mono text-[12px] leading-6 text-zinc-100">
              {response.body}
            </pre>
          ) : (
            <div className="flex min-h-[392px] items-center justify-center text-xs text-zinc-600">
              Send a request to inspect the response.
            </div>
          )}
        </div>
      </div>

      <div className="rounded border border-zinc-800 bg-zinc-950">
        <div className="border-b border-zinc-800 px-3 py-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          Response headers
        </div>
        <div className="space-y-1 p-3 font-mono text-[12px] text-zinc-400">
          {response?.headers.length ? (
            response.headers.map(([key, value]) => (
              <div key={key}>
                {key}: {value}
              </div>
            ))
          ) : (
            <div className="text-zinc-600">No response headers yet.</div>
          )}
        </div>
      </div>
    </section>
  );
}
