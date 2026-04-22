"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, cn, toolItems } from "@/lib/utils";

type SidebarProps = {
  open: boolean;
  onClose: () => void;
};

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <button
        type="button"
        className={cn(
          "fixed inset-0 z-30 bg-black/80 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
        aria-label="Close sidebar"
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-56 flex-col border-r border-zinc-800 bg-black",
          "transition-opacity lg:translate-x-0",
          open
            ? "translate-x-0 opacity-100"
            : "-translate-x-full opacity-100 lg:translate-x-0",
        )}
      >
        <div className="border-b border-zinc-800 px-3 py-3">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500">
            ToolSmith
          </div>
        </div>
        <nav className="flex-1 space-y-1 px-2 py-2">
          {toolItems.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-2 rounded px-2 py-2 text-sm text-zinc-400",
                  active
                    ? "bg-zinc-950 text-white"
                    : "hover:bg-zinc-950 hover:text-white",
                )}
              >
                <Icon name={item.icon} className="h-4 w-4" />
                <span className="truncate">{item.title}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
