"use client";

import Base64Actions from "@/components/tools/base-64/Base64Actions";
import Base64Input from "@/components/tools/base-64/Base64Input";
import Base64Output from "@/components/tools/base-64/Base64Output";
import { useBase64Tool } from "@/components/tools/base-64/useBase64Tool";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Icon } from "@/lib/utils";

export default function Base64Tool() {
  const {
    input,
    mode,
    output,
    error,
    resolvedMode,
    statusText,
    setInput,
    setMode,
    handleCopy,
    handleSwap,
  } = useBase64Tool();

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader
          title="Base64 Encode & Decode"
          description="Convert UTF-8 text and Base64 instantly with manual controls or auto-detect."
          icon={<Icon name="binary" className="h-4 w-4" />}
          action={<span className="font-mono text-xs text-zinc-500">{statusText}</span>}
        />
        <CardBody className="space-y-4">
          <Base64Actions
            mode={mode}
            onModeChange={setMode}
            onSwap={handleSwap}
            onCopy={handleCopy}
            disableOutputActions={!output || !!error}
          />

          <p className="text-xs text-zinc-500">
            Auto mode decodes readable Base64 text and encodes everything else.
          </p>

          <div className="grid gap-3 xl:grid-cols-2">
            <Base64Input value={input} mode={mode} onChange={setInput} />
            <Base64Output
              output={output}
              error={error}
              resolvedMode={resolvedMode}
            />
          </div>

          {error ? (
            <div className="rounded border border-zinc-800 bg-zinc-950 px-3 py-2 font-mono text-xs text-zinc-400">
              Error: {error}
            </div>
          ) : null}
        </CardBody>
      </Card>
    </div>
  );
}
