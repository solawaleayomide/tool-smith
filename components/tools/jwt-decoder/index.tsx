"use client";

import JwtActions from "@/components/tools/jwt-decoder/JwtActions";
import JwtInput from "@/components/tools/jwt-decoder/JwtInput";
import JwtOutput from "@/components/tools/jwt-decoder/JwtOutput";
import { useJwtDecoder } from "@/components/tools/jwt-decoder/useJwtDecoder";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Icon } from "@/lib/utils";

export default function JwtDecoder() {
  const {
    token,
    header,
    payload,
    expiry,
    error,
    setToken,
    decodeCurrentToken,
    loadSample,
  } = useJwtDecoder();

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader
          title="JWT Decoder"
          description="Decode JWT header and payload blocks with a compact code-oriented interface."
          icon={<Icon name="key" className="h-4 w-4" />}
          action={
            expiry ? (
              <span className="font-mono text-xs text-zinc-500">exp {expiry}</span>
            ) : null
          }
        />
        <CardBody className="space-y-4">
          <JwtActions
            onDecode={decodeCurrentToken}
            onLoadSample={loadSample}
            disableDecode={!token.trim()}
          />
          <JwtInput value={token} onChange={setToken} />

          {error ? (
            <div className="rounded border border-zinc-800 bg-zinc-950 px-3 py-2 font-mono text-xs text-zinc-400">
              Error: {error}
            </div>
          ) : null}

          <JwtOutput header={header} payload={payload} />
        </CardBody>
      </Card>
    </div>
  );
}
