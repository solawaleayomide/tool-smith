"use client";

import UuidActions from "@/components/tools/uuid-generator/UuidActions";
import UuidInput from "@/components/tools/uuid-generator/UuidInput";
import UuidOutput from "@/components/tools/uuid-generator/UuidOutput";
import { useUuidGenerator } from "@/components/tools/uuid-generator/useUuidGenerator";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Icon } from "@/lib/utils";

export default function UuidGenerator() {
  const {
    count,
    output,
    error,
    statusText,
    setCount,
    handleGenerate,
    handleCopy,
  } = useUuidGenerator();

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader
          title="UUID Generator"
          description="Generate UUID v4 values instantly, one at a time or in larger batches."
          icon={<Icon name="hash" className="h-4 w-4" />}
          action={<span className="font-mono text-xs text-zinc-500">{statusText}</span>}
        />
        <CardBody className="space-y-4">
          <UuidActions
            count={count}
            onGenerate={handleGenerate}
            onCopy={handleCopy}
            disableCopy={!output || !!error}
          />

          <UuidInput count={count} onCountChange={setCount} />
          <UuidOutput output={output} />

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
