import { Outlet, createFileRoute, useNavigate } from "@tanstack/react-router";
import { BadgeCheck, ChartColumn } from "lucide-react";
import { useEffect } from "react";

import { AppShell, KodoLoading, type NavItem } from "@/components/app-shell";
import { useAppStore } from "@/lib/app-store";

const adminNav: readonly NavItem[] = [
  { to: "/verifikasi", label: "Verifikasi psikolog", icon: BadgeCheck },
  { to: "/statistik", label: "Statistik", icon: ChartColumn },
];

export const Route = createFileRoute("/_admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const { ready, role } = useAppStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (ready && role !== "admin") void navigate({ to: "/" });
  }, [ready, role, navigate]);

  if (!ready || role !== "admin") return <KodoLoading />;

  return (
    <AppShell nav={adminNav} roleLabel="Admin">
      <Outlet />
    </AppShell>
  );
}
