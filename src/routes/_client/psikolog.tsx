import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { addDays, format, startOfDay } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { BadgeCheck, Star } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { PageHeading } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toDateKey, useAppStore } from "@/lib/app-store";
import { TIME_SLOTS, formatRupiah, psychologists, type Psychologist } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_client/psikolog")({
  head: () => ({
    meta: [
      { title: "Cari Psikolog — Ruang Pulih" },
      {
        name: "description",
        content: "Temukan psikolog terverifikasi di Ruang Pulih, lihat keahlian dan tarifnya, lalu pilih jadwal sesi.",
      },
      { property: "og:title", content: "Cari Psikolog — Ruang Pulih" },
      {
        property: "og:description",
        content: "Psikolog terverifikasi dengan keahlian, tarif, dan jadwal yang bisa kamu pilih sendiri.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PsychologistsPage,
});

function PsychologistsPage() {
  const { bookSession } = useAppStore();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<Psychologist | null>(null);
  const [date, setDate] = useState<Date | undefined>();
  const [time, setTime] = useState<string | null>(null);
  const tomorrow = startOfDay(addDays(new Date(), 1));

  const open = (psychologist: Psychologist) => {
    setSelected(psychologist);
    setDate(undefined);
    setTime(null);
  };

  const confirm = () => {
    if (!selected || !date || !time) return;
    bookSession({ psychologist: selected, date: toDateKey(date), time });
    toast.success("Sesi berhasil dijadwalkan!", {
      description: `${format(date, "EEEE, d MMMM yyyy", { locale: localeId })} pukul ${time} WIB`,
      action: { label: "Lihat riwayat", onClick: () => void navigate({ to: "/riwayat" }) },
    });
    setSelected(null);
  };

  return (
    <div>
      <PageHeading
        title="Cari Psikolog"
        description="Semua psikolog di sini sudah melewati verifikasi ijazah, STR, dan SIPP oleh tim Ruang Pulih."
      />

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {psychologists.map((psychologist, index) => (
          <li key={psychologist.id} className="flex flex-col overflow-hidden rounded-3xl border bg-card shadow-soft">
            <div className="relative">
              <img
                src={psychologist.photo}
                alt={`Foto ${psychologist.name}`}
                width={480}
                height={480}
                loading={index < 3 ? "eager" : "lazy"}
                className="aspect-[4/3] w-full object-cover object-top"
              />
              {psychologist.verified && (
                <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-card px-3 py-1 text-xs font-extrabold text-primary shadow-soft">
                  <BadgeCheck className="size-4" aria-hidden />
                  Terverifikasi
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h2 className="text-lg leading-snug">{psychologist.name}</h2>
              <p className="mt-1 font-bold text-primary">{psychologist.specialty}</p>
              <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                <Star className="size-4 fill-butter text-chart-4" aria-hidden />
                {psychologist.rating.toFixed(1).replace(".", ",")} · {psychologist.years} tahun pengalaman
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {psychologist.topics.map((topic) => (
                  <span key={topic} className="rounded-full bg-secondary px-3 py-1 text-xs font-bold">
                    {topic}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-1 items-end justify-between gap-3">
                <p>
                  <span className="text-xl font-extrabold">{formatRupiah(psychologist.price)}</span>
                  <span className="text-sm text-muted-foreground"> / sesi</span>
                </p>
                <Button onClick={() => open(psychologist)} aria-label={`Book ${psychologist.name}`}>
                  Book
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <Dialog open={selected !== null} onOpenChange={(isOpen) => !isOpen && setSelected(null)}>
        <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Pilih jadwal sesi</DialogTitle>
            <DialogDescription>
              {selected ? `${selected.name} · ${formatRupiah(selected.price)} / sesi (50 menit)` : ""}
            </DialogDescription>
          </DialogHeader>

          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            locale={localeId}
            disabled={{ before: tomorrow }}
            startMonth={tomorrow}
            className="pointer-events-auto mx-auto rounded-2xl bg-muted"
          />

          <div>
            <p className="text-sm font-extrabold">Pilih jam (WIB)</p>
            <div role="group" aria-label="Pilih jam" className="mt-2 flex flex-wrap gap-2">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  aria-pressed={time === slot}
                  onClick={() => setTime(slot)}
                  className={cn(
                    "cursor-pointer rounded-full border-2 border-border bg-card px-4 py-1.5 text-sm font-bold transition hover:bg-secondary focus-visible:border-primary focus-visible:outline-hidden",
                    time === slot && "border-primary bg-sage text-accent-foreground",
                  )}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setSelected(null)}>
              Batal
            </Button>
            <Button onClick={confirm} disabled={!date || !time}>
              Konfirmasi jadwal
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
