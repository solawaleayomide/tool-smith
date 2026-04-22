"use client";

import JsonActions from "@/components/tools/json-formatter/JsonActions";
import JsonInput from "@/components/tools/json-formatter/JsonInput";
import JsonOutput from "@/components/tools/json-formatter/JsonOutput";
import { useJsonFormatter } from "@/components/tools/json-formatter/useJsonFormatter";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Icon } from "@/lib/utils";

export default function JsonFormatter() {
  const {
    input,
    output,
    error,
    statusText,
    setInput,
    handleFormat,
    handleMinify,
    handleCopy,
  } = useJsonFormatter();

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader
          title="JSON Formatter"
          description="Format or minify raw JSON with code-style input and output panes."
          icon={<Icon name="braces" className="h-4 w-4" />}
          action={<span className="font-mono text-xs text-zinc-500">{statusText}</span>}
        />
        <CardBody className="space-y-4">
          <JsonActions
            onFormat={handleFormat}
            onMinify={handleMinify}
            onCopy={handleCopy}
            disableCopy={!output}
          />

          <div className="grid gap-3 xl:grid-cols-2">
            <JsonInput value={input} onChange={setInput} />
            <JsonOutput output={output} error={error} />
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
