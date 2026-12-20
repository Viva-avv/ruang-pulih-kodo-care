import { Link, createFileRoute } from "@tanstack/react-router";
import { format, parseISO } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { ArrowRight, CalendarHeart, Smile, Stethoscope } from "lucide-react";

import { Kodo } from "@/components/kodo";
import { toDateKey, useAppStore } from "@/lib/app-store";
import { CLIENT_NAME, moodLabels } from "@/lib/mock-data";

export const Route = createFileRoute("/_client/dashboard")({
  head: () => ({
    meta: [
      { title: "Beranda — Ruang Pulih" },
      {
        name: "description",
        content: "Beranda Ruang Pulih: sapa Kodo, catat suasana hati, dan atur sesi konsultasimu.",
      },
      { property: "og:title", content: "Beranda — Ruang Pulih" },
      {
        property: "og:description",
        content: "Sapa Kodo, catat suasana hati, dan atur sesi konsultasimu.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DashboardPage,
});

const menu = [
  {
    to: "/suasana-hati",
    title: "Pantau suasana hati",
    text: "Catat perasaanmu hari ini dan lihat polanya selama 30 hari.",
    icon: Smile,
    tone: "bg-butter",
  },
  {
    to: "/psikolog",
    title: "Cari psikolog",
    text: "Temukan psikolog terverifikasi dan pilih jadwal yang cocok.",
    icon: Stethoscope,
    tone: "bg-sage",
  },
  {
    to: "/riwayat",
    title: "Riwayat sesi",
    text: "Lihat sesi yang sudah lewat dan yang akan datang.",
    icon: CalendarHeart,
    tone: "bg-sky",
  },
] as const;

function DashboardPage() {
  const { moods, sessions } = useAppStore();
  const today = toDateKey(new Date());
  const todayMood = moods.find((entry) => entry.date === today);
  const nextSession = sessions
    .filter((session) => session.status === "Akan datang")
    .sort((a, b) => a.date.localeCompare(b.date))[0];

  return (
    <div className="space-y-8">
      <section className="bg-pond grid items-center gap-6 rounded-3xl p-6 shadow-soft sm:grid-cols-[auto_minmax(0,1fr)] sm:p-10">
        <Kodo className="mx-auto h-32 animate-kodo-bob sm:h-40" />
        <div className="min-w-0 text-center sm:text-left">
          <p className="mx-auto w-fit rounded-full bg-card px-4 py-1.5 text-sm font-bold sm:mx-0">
            Kodo bilang: “Pelan-pelan saja, ya.”
          </p>
          <h1 className="mt-4 text-3xl sm:text-5xl">Halo, {CLIENT_NAME}!</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Bagaimana kabarmu hari ini? Ruang ini milikmu, tidak ada yang perlu diburu.
          </p>
        </div>
      </section>

      <section aria-label="Menu" className="grid gap-4 md:grid-cols-3">
        {menu.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`group flex flex-col rounded-3xl p-6 shadow-soft transition hover:-translate-y-1 ${item.tone}`}
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-card">
              <item.icon className="size-6 text-primary" aria-hidden />
            </span>
            <h2 className="mt-5 text-xl text-accent-foreground">{item.title}</h2>
            <p className="mt-1 flex-1 text-sm text-accent-foreground/80">{item.text}</p>
            <span className="mt-5 flex items-center gap-1 text-sm font-extrabold text-accent-foreground">
              Buka
              <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="flex items-center gap-4 rounded-3xl border bg-card p-6">
          {todayMood ? <Kodo mood={todayMood.mood} className="h-16 shrink-0" /> : <Kodo className="h-16 shrink-0" />}
          <div className="min-w-0">
            <h2 className="text-lg">Suasana hati hari ini</h2>
            <p className="text-sm text-muted-foreground">
              {todayMood
                ? `Kamu mencatat: ${moodLabels[todayMood.mood]}.`
                : "Belum ada catatan untuk hari ini."}
            </p>
            <Link to="/suasana-hati" className="mt-2 inline-block text-sm font-extrabold text-primary">
              {todayMood ? "Ubah catatan" : "Catat sekarang"}
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border bg-card p-6">
          <h2 className="text-lg">Sesi berikutnya</h2>
          {nextSession ? (
            <>
              <p className="mt-1 font-bold">{nextSession.psychologistName}</p>
              <p className="text-sm text-muted-foreground">
                {format(parseISO(nextSession.date), "EEEE, d MMMM yyyy", { locale: localeId })} · pukul{" "}
                {nextSession.time} WIB
              </p>
            </>
          ) : (
            <p className="mt-1 text-sm text-muted-foreground">Belum ada sesi yang dijadwalkan.</p>
          )}
          <Link to="/riwayat" className="mt-2 inline-block text-sm font-extrabold text-primary">
            Lihat semua sesi
          </Link>
        </div>
      </section>
    </div>
  );
}
