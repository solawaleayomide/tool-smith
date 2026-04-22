"use client";

import ApiActions from "@/components/tools/api-tester/ApiActions";
import ApiInput from "@/components/tools/api-tester/ApiInput";
import ApiOutput from "@/components/tools/api-tester/ApiOutput";
import { useApiTester } from "@/components/tools/api-tester/useApiTester";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Icon } from "@/lib/utils";

export default function ApiTester() {
  const {
    method,
    url,
    headers,
    body,
    response,
    error,
    loading,
    supportsBody,
    setMethod,
    setUrl,
    setBody,
    updateHeader,
    removeHeader,
    addHeader,
    sendRequest,
  } = useApiTester();

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader
          title="API Tester"
          description="Compose requests and inspect responses in a terminal-style workspace."
          icon={<Icon name="send" className="h-4 w-4" />}
          action={
            response ? (
              <span className="font-mono text-xs text-zinc-500">status {response.status}</span>
            ) : null
          }
        />
        <CardBody className="space-y-4">
          <ApiActions
            method={method}
            url={url}
            loading={loading}
            onMethodChange={setMethod}
            onUrlChange={setUrl}
            onSend={sendRequest}
          />

          <div className="grid gap-3 xl:grid-cols-[360px_minmax(0,1fr)]">
            <ApiInput
              headers={headers}
              body={body}
              supportsBody={supportsBody}
              onHeaderChange={updateHeader}
              onHeaderRemove={removeHeader}
              onHeaderAdd={addHeader}
              onBodyChange={setBody}
            />
            <ApiOutput response={response} error={error} />
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
