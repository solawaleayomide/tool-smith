"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

type ToastMessage = {
  id: string;
  text: string;
};

type LayoutContextValue = {
  showToast: (text: string) => void;
};

const LayoutContext = createContext<LayoutContextValue | null>(null);

export function useToast() {
  const value = useContext(LayoutContext);

  if (!value) {
    throw new Error("useToast must be used inside Layout.");
  }

  return value;
}

export default function Layout({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const value = useMemo<LayoutContextValue>(
    () => ({
      showToast(text) {
        const id =
          typeof crypto.randomUUID === "function"
            ? crypto.randomUUID()
            : `${Date.now()}`;

        setToasts((current) => [...current, { id, text }]);

        window.setTimeout(() => {
          setToasts((current) => current.filter((item) => item.id !== id));
        }, 2200);
      },
    }),
    [],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSidebarOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <LayoutContext.Provider value={value}>
      <div className="min-h-screen bg-black text-white">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="lg:pl-56">
          <Topbar onMenuClick={() => setSidebarOpen((open) => !open)} />
          <main className="px-3 py-3 sm:px-4">{children}</main>
        </div>
        <div className="fixed right-3 top-3 z-50 flex w-full max-w-xs flex-col gap-2">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className="rounded border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-200"
            >
              {toast.text}
            </div>
          ))}
        </div>
      </div>
    </LayoutContext.Provider>
  );
}
