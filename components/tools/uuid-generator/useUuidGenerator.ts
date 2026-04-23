"use client";

import { useMemo, useState } from "react";
import { useToast } from "@/components/Layout";
import { generateUuidBatch } from "@/lib/uuidGeneratorUtils";
import { copyText } from "@/lib/utils";

const initialCount = 10;

export function useUuidGenerator() {
  const [count, setCount] = useState(initialCount);
  const [uuids, setUuids] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { showToast } = useToast();

  const output = useMemo(() => uuids.join("\n"), [uuids]);
  const statusText = error
    ? "Invalid quantity"
    : uuids.length
      ? `${uuids.length} ${uuids.length === 1 ? "UUID" : "UUIDs"} ready`
      : "Ready to generate";

  function updateCount(nextCount: number) {
    setCount(nextCount);
    setError(null);
  }

  function handleGenerate() {
    try {
      const nextUuids = generateUuidBatch(count);
      setUuids(nextUuids);
      setError(null);
      showToast(nextUuids.length === 1 ? "UUID generated" : "UUID batch generated");
    } catch (issue) {
      const message =
        issue instanceof Error ? issue.message : "Unable to generate UUIDs.";
      setError(message);
      showToast("Generation failed");
    }
  }

  async function handleCopy() {
    if (!output || error) {
      return;
    }

    await copyText(output);
    showToast(uuids.length === 1 ? "Copied UUID" : "Copied UUIDs");
  }

  return {
    count,
    output,
    error,
    statusText,
    setCount: updateCount,
    handleGenerate,
    handleCopy,
  };
}
