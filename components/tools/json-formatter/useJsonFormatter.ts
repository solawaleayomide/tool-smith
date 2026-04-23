"use client";

import { useMemo, useState } from "react";
import { useToast } from "@/components/Layout";
import { copyText } from "@/lib/utils";
import { formatJson, minifyJson } from "@/lib/jsonFormatterUtils";

const sampleInput = `{ 
  "app": "DevBox",
  "mode": "production",
  "tools": ["json", "jwt", "api", "password"],
  "meta": {
    "compact": true,
    "flat": true
  }
}`;

export function useJsonFormatter() {
  const [input, setInput] = useState(sampleInput);
  const [output, setOutput] = useState(() => formatJson(sampleInput));
  const [error, setError] = useState<string | null>(null);
  const { showToast } = useToast();

  const statusText = useMemo(() => {
    if (error) {
      return "Invalid JSON";
    }

    return output ? "Ready" : "Waiting for input";
  }, [error, output]);

  function runAction(action: "format" | "minify") {
    try {
      const nextOutput =
        action === "format" ? formatJson(input) : minifyJson(input);
      setOutput(nextOutput);
      setError(null);
      showToast(action === "format" ? "JSON formatted" : "JSON minified");
    } catch (issue) {
      const message =
        issue instanceof Error ? issue.message : "Unable to process JSON.";
      setOutput("");
      setError(message);
      showToast("Invalid JSON");
    }
  }

  async function handleCopy() {
    if (!output) {
      return;
    }

    await copyText(output);
    showToast("Copied output");
  }

  return {
    input,
    output,
    error,
    statusText,
    setInput,
    handleFormat: () => runAction("format"),
    handleMinify: () => runAction("minify"),
    handleCopy,
  };
}
