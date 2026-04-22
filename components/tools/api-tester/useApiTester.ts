"use client";

import { useState } from "react";
import { useToast } from "@/components/Layout";

export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
export type HeaderRow = { id: string; key: string; value: string };
export type ResponseState = {
  status: number;
  body: string;
  headers: Array<[string, string]>;
};

export function useApiTester() {
  const [method, setMethod] = useState<HttpMethod>("GET");
  const [url, setUrl] = useState("https://jsonplaceholder.typicode.com/todos/1");
  const [headers, setHeaders] = useState<HeaderRow[]>([
    { id: "0", key: "", value: "" },
  ]);
  const [body, setBody] = useState('{\n  "name": "DevBox"\n}');
  const [response, setResponse] = useState<ResponseState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const supportsBody = method === "POST" || method === "PUT";

  function updateHeader(id: string, field: "key" | "value", value: string) {
    setHeaders((current) =>
      current.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  }

  function removeHeader(id: string) {
    setHeaders((current) =>
      current.length === 1
        ? [{ id: "0", key: "", value: "" }]
        : current.filter((item) => item.id !== id),
    );
  }

  function addHeader() {
    setHeaders((current) => [
      ...current,
      { id: String(Date.now()), key: "", value: "" },
    ]);
  }

  async function sendRequest() {
    try {
      setLoading(true);
      setError(null);

      const headerObject = headers.reduce<Record<string, string>>((acc, item) => {
        if (item.key.trim()) {
          acc[item.key.trim()] = item.value;
        }
        return acc;
      }, {});

      const requestInit: RequestInit = { method, headers: headerObject };

      if (supportsBody && body.trim()) {
        JSON.parse(body);

        if (!headerObject["Content-Type"]) {
          headerObject["Content-Type"] = "application/json";
        }

        requestInit.body = body;
      }

      const result = await fetch(url, requestInit);
      const raw = await result.text();
      let formatted = raw;

      try {
        formatted = JSON.stringify(JSON.parse(raw), null, 2);
      } catch {
        formatted = raw;
      }

      setResponse({
        status: result.status,
        body: formatted,
        headers: Array.from(result.headers.entries()),
      });
      showToast("Request completed");
    } catch (issue) {
      const message =
        issue instanceof Error ? issue.message : "Unable to complete request.";
      setError(message);
      showToast("Request failed");
    } finally {
      setLoading(false);
    }
  }

  return {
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
  };
}
