import { createElement, type HTMLAttributes, type SVGProps } from "react";

export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export type IconName =
  | "braces"
  | "key"
  | "send"
  | "lock"
  | "copy"
  | "menu"
  | "close";

export type ToolItem = {
  title: string;
  href: string;
  icon: IconName;
};

export const toolItems: ToolItem[] = [
  { title: "JSON Formatter", href: "/tools/json-formatter", icon: "braces" },
  { title: "JWT Decoder", href: "/tools/jwt-decoder", icon: "key" },
  { title: "API Tester", href: "/tools/api-tester", icon: "send" },
  { title: "Password Generator", href: "/tools/password-generator", icon: "lock" },
];

export function getToolFromPath(pathname: string) {
  return (
    toolItems.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`)) ??
    toolItems[0]
  );
}

export function Icon({
  name,
  ...props
}: SVGProps<SVGSVGElement> & { name: IconName }) {
  const baseProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    ...props,
  };

  switch (name) {
    case "braces":
      return createElement(
        "svg",
        baseProps,
        createElement("path", {
          d: "M9 4H7a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2h2",
        }),
        createElement("path", {
          d: "M15 4h2a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2h-2",
        }),
      );
    case "key":
      return createElement(
        "svg",
        baseProps,
        createElement("circle", { cx: "8", cy: "15", r: "3" }),
        createElement("path", { d: "M10.5 13.5 20 4" }),
        createElement("path", { d: "M17 4h3v3" }),
      );
    case "send":
      return createElement(
        "svg",
        baseProps,
        createElement("path", { d: "M3 11.5 21 3 12.5 21l-1.8-7.7L3 11.5Z" }),
      );
    case "lock":
      return createElement(
        "svg",
        baseProps,
        createElement("rect", { x: "5", y: "11", width: "14", height: "10", rx: "1" }),
        createElement("path", { d: "M8 11V7a4 4 0 1 1 8 0v4" }),
      );
    case "copy":
      return createElement(
        "svg",
        baseProps,
        createElement("rect", { x: "9", y: "9", width: "10", height: "10", rx: "1" }),
        createElement("path", { d: "M6 15H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v1" }),
      );
    case "menu":
      return createElement(
        "svg",
        baseProps,
        createElement("path", { d: "M4 7h16M4 12h16M4 17h16" }),
      );
    case "close":
      return createElement(
        "svg",
        baseProps,
        createElement("path", { d: "M6 6l12 12M18 6 6 18" }),
      );
    default:
      return createElement("svg", baseProps);
  }
}

export function formatJson(input: string) {
  return JSON.stringify(JSON.parse(input), null, 2);
}

export function minifyJson(input: string) {
  return JSON.stringify(JSON.parse(input));
}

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

export type PasswordOptions = {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
};

const passwordSets = {
  uppercase: "ABCDEFGHJKLMNPQRSTUVWXYZ",
  lowercase: "abcdefghijkmnopqrstuvwxyz",
  numbers: "23456789",
  symbols: "!@#$%^&*()-_=+[]{}:;,.?",
} as const;

function randomIndex(max: number) {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return array[0] % max;
}

export function generatePassword(options: PasswordOptions) {
  const enabled = Object.entries(passwordSets).filter(
    ([key]) => options[key as keyof typeof passwordSets],
  );

  if (!enabled.length) {
    throw new Error("Enable at least one character set.");
  }

  const combined = enabled.map(([, chars]) => chars).join("");
  const chars = enabled.map(([, chars]) => chars[randomIndex(chars.length)]);

  while (chars.length < options.length) {
    chars.push(combined[randomIndex(combined.length)]);
  }

  for (let index = chars.length - 1; index > 0; index -= 1) {
    const swap = randomIndex(index + 1);
    [chars[index], chars[swap]] = [chars[swap], chars[index]];
  }

  return chars.join("");
}

export function getPasswordStrength(options: PasswordOptions) {
  let score = 0;
  if (options.length >= 12) score += 1;
  if (options.length >= 18) score += 1;
  if (options.uppercase) score += 1;
  if (options.lowercase) score += 1;
  if (options.numbers) score += 1;
  if (options.symbols) score += 1;

  if (score <= 2) return "Weak";
  if (score <= 4) return "Medium";
  return "Strong";
}

export async function copyText(value: string) {
  await navigator.clipboard.writeText(value);
}

export type DivProps = HTMLAttributes<HTMLDivElement>;
