import type { ReactNode } from "react";

import { Header } from "@/app/layout/Header";

type AppLayoutProps = {
  children: ReactNode;
};

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <Header />
      <main className="flex flex-1 px-6 py-10">
        <div className="mx-auto w-full max-w-5xl flex-1">{children}</div>
      </main>
    </div>
  );
}
