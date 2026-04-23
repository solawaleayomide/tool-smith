export function decodeJwtToken(token: string) {
  const parts = token.trim().split(".");

  if (parts.length < 2) {
    throw new Error("A JWT must contain both header and payload segments.");
  }

  const decodePart = (value: string) => {
    const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
    const bytes = Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));

    return JSON.parse(new TextDecoder().decode(bytes)) as Record<string, unknown>;
  };

  const header = decodePart(parts[0]);
  const payload = decodePart(parts[1]);
  const exp = typeof payload.exp === "number" ? payload.exp : null;

  return {
    header,
    payload,
    expiry: exp ? new Date(exp * 1000).toLocaleString() : null,
  };
}
