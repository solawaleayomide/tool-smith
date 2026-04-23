function bytesToHex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join(
    "",
  );
}

export function generateUuidV4() {
  if (typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  const hex = bytesToHex(bytes);

  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    hex.slice(12, 16),
    hex.slice(16, 20),
    hex.slice(20),
  ].join("-");
}

export function generateUuidBatch(count: number) {
  const safeCount = Number.isFinite(count) ? Math.floor(count) : 0;

  if (safeCount < 1 || safeCount > 100) {
    throw new Error("Choose a quantity between 1 and 100.");
  }

  return Array.from({ length: safeCount }, () => generateUuidV4());
}
