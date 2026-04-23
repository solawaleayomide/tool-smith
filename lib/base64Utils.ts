export type Base64Mode = "auto" | "encode" | "decode";

export type Base64ResolvedMode = "encode" | "decode";

function bytesToBinary(bytes: Uint8Array) {
  let binary = "";

  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });

  return binary;
}

function normalizeBase64Input(input: string) {
  return input.replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
}

function isReadableText(value: string) {
  if (!value) {
    return false;
  }

  return !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value);
}

export function encodeBase64Text(input: string) {
  if (!input) {
    return "";
  }

  return btoa(bytesToBinary(new TextEncoder().encode(input)));
}

export function decodeBase64Text(input: string) {
  const normalized = normalizeBase64Input(input.trim());

  if (!normalized) {
    return "";
  }

  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(normalized)) {
    throw new Error("Input is not valid Base64 text.");
  }

  if (normalized.length % 4 === 1) {
    throw new Error("Input is not valid Base64 text.");
  }

  try {
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
    const bytes = Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));

    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw new Error("Input is not valid Base64 text.");
  }
}

export function detectBase64Mode(input: string): Base64ResolvedMode {
  const trimmed = input.trim();

  if (!trimmed) {
    return "encode";
  }

  const normalized = trimmed.replace(/\s+/g, "");
  const hasMarkers = /[=+/_-]/.test(normalized);
  const hasMixedCase = /[A-Z]/.test(normalized) && /[a-z]/.test(normalized);
  const hasDigits = /\d/.test(normalized);

  if (!/^[A-Za-z0-9+/_-]*={0,2}$/.test(normalized)) {
    return "encode";
  }

  if (normalized.length % 4 === 1) {
    return "encode";
  }

  if (!hasMarkers && !hasMixedCase && !hasDigits) {
    return "encode";
  }

  try {
    const decoded = decodeBase64Text(trimmed);
    return isReadableText(decoded) ? "decode" : "encode";
  } catch {
    return "encode";
  }
}

export function transformBase64(input: string, mode: Base64Mode) {
  const resolvedMode = mode === "auto" ? detectBase64Mode(input) : mode;

  return {
    mode: resolvedMode,
    output:
      resolvedMode === "decode"
        ? decodeBase64Text(input)
        : encodeBase64Text(input),
  };
}
