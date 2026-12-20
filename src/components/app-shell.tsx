import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Kodo } from "@/components/kodo";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/app-store";

export type NavItem = {
  to: "/dashboard" | "/suasana-hati" | "/psikolog" | "/riwayat" | "/verifikasi" | "/statistik";
  label: string;
  icon: LucideIcon;
};

export function AppShell({
  nav,
  roleLabel,
  children,
}: {
  nav: readonly NavItem[];
  roleLabel: string;
  children: ReactNode;
}) {
  const { logout } = useAppStore();
  const navigate = useNavigate();
  const home = nav[0]?.to ?? "/dashboard";

  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
          <Link to={home} className="flex shrink-0 items-center gap-2">
            <Kodo className="h-9" />
            <span className="text-lg font-extrabold tracking-tight">Ruang Pulih</span>
          </Link>

          <div className="ml-auto flex items-center gap-2 lg:order-last">
            <span className="rounded-full bg-butter px-3 py-1 text-xs font-bold text-accent-foreground">
              {roleLabel}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                logout();
                void navigate({ to: "/" });
              }}
            >
              <LogOut aria-hidden />
              Keluar
            </Button>
          </div>

          <nav
            aria-label="Menu utama"
            className="-mx-4 flex w-[calc(100%+2rem)] gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:ml-4 lg:w-auto lg:flex-1 lg:px-0 lg:pb-0"
          >
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-muted-foreground transition-colors hover:bg-secondary data-[status=active]:bg-primary data-[status=active]:text-primary-foreground"
              >
                <item.icon className="size-4" aria-hidden />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">{children}</main>
    </div>
  );
}

export function KodoLoading() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 py-24">
      <Kodo className="h-24 animate-kodo-bob" />
      <p className="text-sm font-bold text-muted-foreground">Kodo sedang menyiapkan ruangmu…</p>
    </div>
  );
}

export function PageHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-8">
      <h1 className="text-3xl sm:text-4xl">{title}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>
    </div>
  );
}
