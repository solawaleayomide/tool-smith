import { createElement, type SVGProps } from "react";

export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export type IconName =
  | "braces"
  | "key"
  | "send"
  | "lock"
  | "binary"
  | "hash"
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
  {
    title: "Password Generator",
    href: "/tools/password-generator",
    icon: "lock",
  },
  { title: "Base64", href: "/tools/base-64", icon: "binary" },
  { title: "UUID Generator", href: "/tools/uuid-generator", icon: "hash" },
];

export function getToolFromPath(pathname: string) {
  return (
    toolItems.find(
      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
    ) ?? toolItems[0]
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
        createElement("rect", {
          x: "5",
          y: "11",
          width: "14",
          height: "10",
          rx: "1",
        }),
        createElement("path", { d: "M8 11V7a4 4 0 1 1 8 0v4" }),
      );
    case "binary":
      return createElement(
        "svg",
        baseProps,
        createElement("path", { d: "M7 5h4v4H7zM7 15h4v4H7zM13 5h4v14h-4" }),
      );
    case "hash":
      return createElement(
        "svg",
        baseProps,
        createElement("path", { d: "M9 4 7 20M17 4 15 20M4 9h16M3 15h16" }),
      );
    case "copy":
      return createElement(
        "svg",
        baseProps,
        createElement("rect", {
          x: "9",
          y: "9",
          width: "10",
          height: "10",
          rx: "1",
        }),
        createElement("path", {
          d: "M6 15H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v1",
        }),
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

export async function copyText(value: string) {
  await navigator.clipboard.writeText(value);
}
