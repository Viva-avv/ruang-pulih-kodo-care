import { Outlet, createFileRoute, useNavigate } from "@tanstack/react-router";
import { CalendarHeart, Home, Smile, Stethoscope } from "lucide-react";
import { useEffect } from "react";

import { AppShell, KodoLoading, type NavItem } from "@/components/app-shell";
import { useAppStore } from "@/lib/app-store";

const clientNav: readonly NavItem[] = [
  { to: "/dashboard", label: "Beranda", icon: Home },
  { to: "/suasana-hati", label: "Suasana hati", icon: Smile },
  { to: "/psikolog", label: "Cari psikolog", icon: Stethoscope },
  { to: "/riwayat", label: "Riwayat sesi", icon: CalendarHeart },
];

export const Route = createFileRoute("/_client")({
  component: ClientLayout,
});

function ClientLayout() {
  const { ready, role } = useAppStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (ready && role !== "client") void navigate({ to: "/" });
  }, [ready, role, navigate]);

  if (!ready || role !== "client") return <KodoLoading />;

  return (
    <AppShell nav={clientNav} roleLabel="Client">
      <Outlet />
    </AppShell>
  );
}
