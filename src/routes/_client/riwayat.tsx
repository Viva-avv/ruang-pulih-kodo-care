import { Link, createFileRoute } from "@tanstack/react-router";
import { format, parseISO } from "date-fns";
import { id as localeId } from "date-fns/locale";

import { PageHeading } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAppStore } from "@/lib/app-store";
import { formatRupiah } from "@/lib/mock-data";

export const Route = createFileRoute("/_client/riwayat")({
  head: () => ({
    meta: [
      { title: "Riwayat Sesi — Ruang Pulih" },
      {
        name: "description",
        content: "Daftar sesi konsultasi yang sudah lewat dan yang akan datang di Ruang Pulih.",
      },
      { property: "og:title", content: "Riwayat Sesi — Ruang Pulih" },
      {
        property: "og:description",
        content: "Sesi konsultasi yang sudah lewat dan yang akan datang.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HistoryPage,
});

function HistoryPage() {
  const { sessions } = useAppStore();
  const sorted = [...sessions].sort((a, b) => b.date.localeCompare(a.date));
  const upcoming = sessions.filter((session) => session.status === "Akan datang").length;
  const done = sessions.filter((session) => session.status === "Selesai").length;

  return (
    <div>
      <PageHeading
        title="Riwayat Sesi"
        description="Semua sesi konsultasimu, dari yang akan datang sampai yang sudah selesai."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-center">
        <p className="rounded-3xl bg-sky px-5 py-4 font-bold text-accent-foreground">
          <span className="text-2xl font-extrabold">{upcoming}</span> sesi akan datang
        </p>
        <p className="rounded-3xl bg-sage px-5 py-4 font-bold text-accent-foreground">
          <span className="text-2xl font-extrabold">{done}</span> sesi selesai
        </p>
        <Button asChild size="lg">
          <Link to="/psikolog">Jadwalkan sesi baru</Link>
        </Button>
      </div>

      <div className="overflow-hidden rounded-3xl border bg-card shadow-soft">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted hover:bg-muted">
              <TableHead className="px-5">Tanggal</TableHead>
              <TableHead>Jam</TableHead>
              <TableHead>Psikolog</TableHead>
              <TableHead>Metode</TableHead>
              <TableHead>Biaya</TableHead>
              <TableHead className="pr-5">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sorted.map((session) => (
              <TableRow key={session.id}>
                <TableCell className="whitespace-nowrap px-5 font-bold">
                  {format(parseISO(session.date), "EEE, d MMM yyyy", { locale: localeId })}
                </TableCell>
                <TableCell className="whitespace-nowrap">{session.time} WIB</TableCell>
                <TableCell className="min-w-56">{session.psychologistName}</TableCell>
                <TableCell className="whitespace-nowrap">{session.method}</TableCell>
                <TableCell className="whitespace-nowrap">{formatRupiah(session.price)}</TableCell>
                <TableCell className="pr-5">
                  <StatusBadge status={session.status} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
