import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck, Smile, Stethoscope, Users, type LucideIcon } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import { PageHeading } from "@/components/app-shell";
import { Kodo } from "@/components/kodo";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import {
  moodDistribution,
  moodLabels,
  monthlyGrowth,
  platformMoodTrend,
  platformStats,
} from "@/lib/mock-data";

export const Route = createFileRoute("/_admin/statistik")({
  head: () => ({
    meta: [
      { title: "Statistik — Admin Ruang Pulih" },
      {
        name: "description",
        content: "Ringkasan jumlah pengguna, jumlah sesi, dan tren suasana hati di platform Ruang Pulih.",
      },
      { property: "og:title", content: "Statistik — Admin Ruang Pulih" },
      {
        property: "og:description",
        content: "Jumlah pengguna, jumlah sesi, dan tren suasana hati di Ruang Pulih.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: StatsPage,
});

const number = (value: number) => new Intl.NumberFormat("id-ID").format(value);

const usersConfig = { pengguna: { label: "Pengguna", color: "var(--chart-1)" } } satisfies ChartConfig;
const sessionsConfig = { sesi: { label: "Sesi", color: "var(--chart-2)" } } satisfies ChartConfig;
const moodConfig = { rata: { label: "Rata-rata", color: "var(--chart-3)" } } satisfies ChartConfig;

const moodBar = {
  1: "bg-mood-1",
  2: "bg-mood-2",
  3: "bg-mood-3",
  4: "bg-mood-4",
  5: "bg-mood-5",
} as const;

function StatCard({
  icon: Icon,
  label,
  value,
  note,
  tone,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  note: string;
  tone: string;
}) {
  return (
    <div className={`rounded-3xl p-5 shadow-soft ${tone}`}>
      <span className="flex size-11 items-center justify-center rounded-full bg-card">
        <Icon className="size-5 text-primary" aria-hidden />
      </span>
      <p className="mt-4 text-sm font-bold text-accent-foreground/80">{label}</p>
      <p className="text-3xl font-extrabold text-accent-foreground">{value}</p>
      <p className="mt-1 text-xs font-bold text-accent-foreground/70">{note}</p>
    </div>
  );
}

function StatsPage() {
  return (
    <div>
      <PageHeading title="Statistik" description="Gambaran singkat pertumbuhan dan suasana hati pengguna Ruang Pulih." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={Users}
          label="Total pengguna"
          value={number(platformStats.totalUsers)}
          note={`+${number(platformStats.newUsersThisMonth)} bulan ini`}
          tone="bg-sage"
        />
        <StatCard
          icon={CalendarCheck}
          label="Total sesi"
          value={number(platformStats.totalSessions)}
          note={`+${number(platformStats.sessionsThisMonth)} bulan ini`}
          tone="bg-sky"
        />
        <StatCard
          icon={Stethoscope}
          label="Psikolog aktif"
          value={number(platformStats.activePsychologists)}
          note="Semua terverifikasi"
          tone="bg-butter"
        />
        <StatCard
          icon={Smile}
          label="Rata-rata suasana hati"
          value={`${platformStats.averageMood.toFixed(1).replace(".", ",")} / 5`}
          note="30 hari terakhir"
          tone="bg-blush"
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border bg-card p-5 shadow-soft sm:p-6">
          <h2 className="text-lg">Pertumbuhan pengguna</h2>
          <p className="text-sm text-muted-foreground">Total pengguna terdaftar, 6 bulan terakhir.</p>
          <ChartContainer config={usersConfig} className="mt-4 aspect-auto h-60 w-full">
            <LineChart data={monthlyGrowth} margin={{ left: 0, right: 12, top: 8 }}>
              <CartesianGrid vertical={false} strokeDasharray="4 4" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis tickLine={false} axisLine={false} width={44} tickFormatter={(v: number) => `${v / 1000}rb`} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line dataKey="pengguna" type="monotone" stroke="var(--color-pengguna)" strokeWidth={3} dot={{ r: 4, fill: "var(--color-pengguna)" }} />
            </LineChart>
          </ChartContainer>
        </section>

        <section className="rounded-3xl border bg-card p-5 shadow-soft sm:p-6">
          <h2 className="text-lg">Sesi per bulan</h2>
          <p className="text-sm text-muted-foreground">Jumlah sesi konsultasi yang berlangsung.</p>
          <ChartContainer config={sessionsConfig} className="mt-4 aspect-auto h-60 w-full">
            <BarChart data={monthlyGrowth} margin={{ left: 0, right: 12, top: 8 }}>
              <CartesianGrid vertical={false} strokeDasharray="4 4" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis tickLine={false} axisLine={false} width={44} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="sesi" fill="var(--color-sesi)" radius={[12, 12, 4, 4]} />
            </BarChart>
          </ChartContainer>
        </section>

        <section className="rounded-3xl border bg-card p-5 shadow-soft sm:p-6">
          <h2 className="text-lg">Tren suasana hati</h2>
          <p className="text-sm text-muted-foreground">Rata-rata harian seluruh pengguna, 30 hari terakhir.</p>
          <ChartContainer config={moodConfig} className="mt-4 aspect-auto h-60 w-full">
            <AreaChart data={platformMoodTrend} margin={{ left: 0, right: 12, top: 8 }}>
              <CartesianGrid vertical={false} strokeDasharray="4 4" />
              <XAxis dataKey="hari" tickLine={false} axisLine={false} tickMargin={8} minTickGap={28} />
              <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tickLine={false} axisLine={false} width={44} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area dataKey="rata" type="monotone" stroke="var(--color-rata)" strokeWidth={3} fill="var(--color-rata)" fillOpacity={0.3} />
            </AreaChart>
          </ChartContainer>
        </section>

        <section className="rounded-3xl border bg-card p-5 shadow-soft sm:p-6">
          <h2 className="text-lg">Sebaran suasana hati</h2>
          <p className="text-sm text-muted-foreground">Porsi catatan suasana hati bulan ini.</p>
          <ul className="mt-5 space-y-3">
            {moodDistribution.map((item) => (
              <li key={item.mood} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
                <Kodo mood={item.mood} className="h-9" label="" />
                <div className="min-w-0">
                  <p className="text-sm font-bold">{moodLabels[item.mood]}</p>
                  <div className="mt-1 h-3 overflow-hidden rounded-full bg-muted">
                    <div className={`h-full rounded-full ${moodBar[item.mood]}`} style={{ width: `${item.percent}%` }} />
                  </div>
                </div>
                <span className="text-sm font-extrabold">{item.percent}%</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className="mt-6 rounded-2xl bg-muted px-4 py-3 text-sm text-muted-foreground">
        Semua angka di halaman ini adalah data contoh. Data suasana hati bersifat refleksi diri, bukan
        indikator diagnosis.
      </p>
    </div>
  );
}
