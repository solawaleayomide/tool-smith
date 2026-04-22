"use client";

import { usePathname } from "next/navigation";
import { Icon, getToolFromPath } from "@/lib/utils";

type TopbarProps = {
  onMenuClick: () => void;
};

export default function Topbar({ onMenuClick }: TopbarProps) {
  const pathname = usePathname();
  const tool = getToolFromPath(pathname);

  return (
    <header className="sticky top-0 z-20 border-b border-zinc-800 bg-black">
      <div className="flex min-h-12 items-center justify-between gap-3 px-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={onMenuClick}
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-zinc-800 text-zinc-400 lg:hidden"
            aria-label="Open sidebar"
          >
            <Icon name="menu" className="h-4 w-4" />
          </button>

          <div className="flex min-w-0 items-center gap-2">
            <Icon name={tool.icon} className="h-4 w-4 text-zinc-400" />
            <h1 className="truncate text-sm font-medium text-white">
              {tool.title}
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
}
