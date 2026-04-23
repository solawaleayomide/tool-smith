"use client";

import { useMemo, useState } from "react";
import { useToast } from "@/components/Layout";
import {
  transformBase64,
  type Base64Mode,
  type Base64ResolvedMode,
} from "@/lib/base64Utils";
import { copyText } from "@/lib/utils";

const sampleInput = "ToolSmith ships fast.";

type Base64State = {
  output: string;
  error: string | null;
  resolvedMode: Base64ResolvedMode;
  statusText: string;
};

export function useBase64Tool() {
  const [input, setInput] = useState(sampleInput);
  const [mode, setMode] = useState<Base64Mode>("auto");
  const { showToast } = useToast();

  const result = useMemo<Base64State>(() => {
    if (!input) {
      return {
        output: "",
        error: null,
        resolvedMode: mode === "decode" ? "decode" : "encode",
        statusText: "Waiting for input",
      };
    }

    try {
      const transformed = transformBase64(input, mode);

      return {
        output: transformed.output,
        error: null,
        resolvedMode: transformed.mode,
        statusText:
          mode === "auto"
            ? `Auto ${transformed.mode}`
            : `${transformed.mode === "encode" ? "Encode" : "Decode"} mode`,
      };
    } catch (issue) {
      const message =
        issue instanceof Error ? issue.message : "Unable to process Base64.";

      return {
        output: "",
        error: message,
        resolvedMode: mode === "decode" ? "decode" : "encode",
        statusText: "Invalid Base64",
      };
    }
  }, [input, mode]);

  async function handleCopy() {
    if (!result.output || result.error) {
      return;
    }

    await copyText(result.output);
    showToast("Copied output");
  }

  function handleSwap() {
    if (!result.output || result.error) {
      return;
    }

    setInput(result.output);

    if (mode === "encode") {
      setMode("decode");
    } else if (mode === "decode") {
      setMode("encode");
    }

    showToast("Swapped input and output");
  }

  return {
    input,
    mode,
    output: result.output,
    error: result.error,
    resolvedMode: result.resolvedMode,
    statusText: result.statusText,
    setInput,
    setMode,
    handleCopy,
    handleSwap,
  };
}
