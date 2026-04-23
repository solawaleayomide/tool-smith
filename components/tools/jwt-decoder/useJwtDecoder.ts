"use client";

import { useState } from "react";
import { useToast } from "@/components/Layout";
import { decodeJwtToken } from "@/lib/jwtDecoderUtils";

const sampleJwt =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkZXZib3giLCJyb2xlIjoiZW5naW5lZXIiLCJleHAiOjE5MjQ5OTIwMDB9.signature";

export function useJwtDecoder() {
  const [token, setToken] = useState("");
  const [header, setHeader] = useState("");
  const [payload, setPayload] = useState("");
  const [expiry, setExpiry] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { showToast } = useToast();

  function decodeToken(value: string) {
    try {
      const decoded = decodeJwtToken(value);
      setHeader(JSON.stringify(decoded.header, null, 2));
      setPayload(JSON.stringify(decoded.payload, null, 2));
      setExpiry(decoded.expiry);
      setError(null);
      showToast("JWT decoded");
    } catch (issue) {
      const message =
        issue instanceof Error ? issue.message : "Unable to decode token.";
      setHeader("");
      setPayload("");
      setExpiry(null);
      setError(message);
      showToast("Invalid JWT");
    }
  }

  function loadSample() {
    setToken(sampleJwt);
    decodeToken(sampleJwt);
  }

  return {
    token,
    header,
    payload,
    expiry,
    error,
    setToken,
    decodeCurrentToken: () => decodeToken(token),
    loadSample,
  };
}
