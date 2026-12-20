import { createFileRoute } from "@tanstack/react-router";
import { format, parseISO } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { Check, FileText, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { PageHeading } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAppStore } from "@/lib/app-store";
import type { Applicant, ApplicantStatus } from "@/lib/mock-data";

export const Route = createFileRoute("/_admin/verifikasi")({
  head: () => ({
    meta: [
      { title: "Verifikasi Psikolog — Admin Ruang Pulih" },
      {
        name: "description",
        content: "Tinjau dokumen ijazah, STR, dan SIPP pendaftar psikolog, lalu setujui atau tolak pengajuannya.",
      },
      { property: "og:title", content: "Verifikasi Psikolog — Admin Ruang Pulih" },
      {
        property: "og:description",
        content: "Tinjau dokumen pendaftar psikolog dan putuskan pengajuannya.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: VerificationPage,
});

const formatDate = (value: string) => format(parseISO(value), "d MMM yyyy", { locale: localeId });

function DocumentPreview({
  kind,
  title,
  issuer,
  number,
  applicant,
}: {
  kind: string;
  title: string;
  issuer: string;
  number: string;
  applicant: Applicant;
}) {
  return (
    <figure className="rounded-2xl border bg-muted p-3">
      <div className="relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-input bg-card px-3 text-center">
        <span className="absolute right-2 top-2 rounded-full bg-butter px-2 py-0.5 text-[10px] font-extrabold text-accent-foreground">
          CONTOH
        </span>
        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{issuer}</p>
        <p className="mt-1 text-sm font-extrabold uppercase">{title}</p>
        <p className="mt-2 text-xs font-bold">{applicant.name}</p>
        <p className="mt-0.5 break-all text-[11px] text-muted-foreground">{number}</p>
        <span
          aria-hidden
          className="absolute bottom-2 left-2 flex size-9 items-center justify-center rounded-full border-2 border-primary/50 text-[8px] font-extrabold text-primary/70"
        >
          SAH
        </span>
      </div>
      <figcaption className="mt-2 flex items-center gap-1.5 text-xs font-extrabold">
        <FileText className="size-4 text-primary" aria-hidden />
        {kind}
      </figcaption>
    </figure>
  );
}

function VerificationPage() {
  const { applicants, updateApplicant } = useAppStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = applicants.find((applicant) => applicant.id === selectedId) ?? null;

  const count = (status: ApplicantStatus) => applicants.filter((a) => a.status === status).length;

  const decide = (applicant: Applicant, status: ApplicantStatus) => {
    updateApplicant(applicant.id, status);
    setSelectedId(null);
    if (status === "Disetujui") toast.success(`${applicant.name} disetujui.`);
    else toast(`${applicant.name} ditolak.`);
  };

  return (
    <div>
      <PageHeading
        title="Verifikasi Psikolog"
        description="Periksa dokumen setiap pendaftar sebelum mereka tampil di daftar psikolog."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <p className="rounded-3xl bg-butter px-5 py-4 font-bold text-accent-foreground">
          <span className="text-2xl font-extrabold">{count("Menunggu")}</span> menunggu
        </p>
        <p className="rounded-3xl bg-sage px-5 py-4 font-bold text-accent-foreground">
          <span className="text-2xl font-extrabold">{count("Disetujui")}</span> disetujui
        </p>
        <p className="rounded-3xl bg-blush px-5 py-4 font-bold text-accent-foreground">
          <span className="text-2xl font-extrabold">{count("Ditolak")}</span> ditolak
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border bg-card shadow-soft">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted hover:bg-muted">
              <TableHead className="px-5">Nama</TableHead>
              <TableHead>Spesialisasi</TableHead>
              <TableHead>Kota</TableHead>
              <TableHead>Tanggal daftar</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="pr-5 text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {applicants.map((applicant) => (
              <TableRow key={applicant.id}>
                <TableCell className="min-w-52 px-5 font-bold">{applicant.name}</TableCell>
                <TableCell className="min-w-44">{applicant.specialty}</TableCell>
                <TableCell className="whitespace-nowrap">{applicant.city}</TableCell>
                <TableCell className="whitespace-nowrap">{formatDate(applicant.submittedAt)}</TableCell>
                <TableCell>
                  <StatusBadge status={applicant.status} />
                </TableCell>
                <TableCell className="pr-5 text-right">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedId(applicant.id)}
                    aria-label={`Lihat detail ${applicant.name}`}
                  >
                    Lihat detail
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={selected !== null} onOpenChange={(isOpen) => !isOpen && setSelectedId(null)}>
        <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="flex flex-wrap items-center gap-2">
                  {selected.name}
                  <StatusBadge status={selected.status} />
                </DialogTitle>
                <DialogDescription>
                  {selected.specialty} · {selected.city} · mendaftar {formatDate(selected.submittedAt)}
                </DialogDescription>
              </DialogHeader>

              <dl className="grid gap-x-6 gap-y-2 rounded-2xl bg-muted p-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-bold text-muted-foreground">Email</dt>
                  <dd className="break-all font-bold">{selected.email}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold text-muted-foreground">Pendidikan</dt>
                  <dd className="font-bold">
                    {selected.university}, {selected.graduationYear}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold text-muted-foreground">Nomor STR</dt>
                  <dd className="break-all font-bold">{selected.strNumber}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold text-muted-foreground">Nomor SIPP</dt>
                  <dd className="break-all font-bold">{selected.sippNumber}</dd>
                </div>
              </dl>

              <div>
                <h3 className="text-base">Pratinjau dokumen</h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <DocumentPreview
                    kind="Ijazah"
                    title="Ijazah Magister Profesi"
                    issuer={selected.university}
                    number={`Lulus tahun ${selected.graduationYear}`}
                    applicant={selected}
                  />
                  <DocumentPreview
                    kind="STR"
                    title="Surat Tanda Registrasi"
                    issuer="Konsil Kesehatan"
                    number={selected.strNumber}
                    applicant={selected}
                  />
                  <DocumentPreview
                    kind="SIPP"
                    title="Surat Izin Praktik Psikologi"
                    issuer="HIMPSI"
                    number={selected.sippNumber}
                    applicant={selected}
                  />
                </div>
              </div>

              <DialogFooter className="gap-2">
                <Button
                  variant="outline"
                  onClick={() => decide(selected, "Ditolak")}
                  disabled={selected.status === "Ditolak"}
                  className="border-destructive text-destructive hover:bg-blush hover:text-destructive"
                >
                  <X aria-hidden />
                  Tolak
                </Button>
                <Button onClick={() => decide(selected, "Disetujui")} disabled={selected.status === "Disetujui"}>
                  <Check aria-hidden />
                  Setujui
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
