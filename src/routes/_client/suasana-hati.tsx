import { createFileRoute } from "@tanstack/react-router";
import { format, parseISO } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { useState } from "react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { toast } from "sonner";

import { PageHeading } from "@/components/app-shell";
import { Kodo, type MoodLevel } from "@/components/kodo";
import { Button } from "@/components/ui/button";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { toDateKey, useAppStore } from "@/lib/app-store";
import { MOOD_LEVELS, emotionTags, moodLabels } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_client/suasana-hati")({
  head: () => ({
    meta: [
      { title: "Pantau Suasana Hati — Ruang Pulih" },
      {
        name: "description",
        content: "Catat suasana hatimu bersama Kodo dan lihat grafik perasaanmu selama 30 hari terakhir.",
      },
      { property: "og:title", content: "Pantau Suasana Hati — Ruang Pulih" },
      {
        property: "og:description",
        content: "Catat suasana hatimu bersama Kodo dan lihat grafik 30 hari terakhir.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MoodPage,
});

const chartConfig = {
  mood: { label: "Suasana hati", color: "var(--chart-1)" },
} satisfies ChartConfig;

function MoodPage() {
  const { moods, logMood } = useAppStore();
  const today = toDateKey(new Date());
  const todayEntry = moods.find((entry) => entry.date === today);
  const [mood, setMood] = useState<MoodLevel | null>(todayEntry?.mood ?? null);
  const [tags, setTags] = useState<string[]>(todayEntry?.tags ?? []);

  const toggleTag = (tag: string) =>
    setTags((current) => (current.includes(tag) ? current.filter((t) => t !== tag) : [...current, tag]));

  const save = () => {
    if (!mood) return;
    logMood({ date: today, mood, tags });
    toast.success("Catatan hari ini tersimpan. Terima kasih sudah jujur pada dirimu 🌱");
  };

  const chartData = moods.map((entry) => ({
    tanggal: format(parseISO(entry.date), "d MMM", { locale: localeId }),
    mood: entry.mood,
  }));
  const average = moods.length ? moods.reduce((sum, entry) => sum + entry.mood, 0) / moods.length : 0;

  return (
    <div>
      <PageHeading
        title="Pantau Suasana Hati"
        description="Pilih wajah Kodo yang paling mirip dengan perasaanmu hari ini. Tidak ada jawaban yang salah."
      />

      <section className="rounded-3xl border bg-card p-5 shadow-soft sm:p-8">
        <h2 className="text-xl">Bagaimana perasaanmu hari ini?</h2>
        <div role="group" aria-label="Pilih suasana hati" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {MOOD_LEVELS.map((level) => (
            <button
              key={level}
              type="button"
              aria-pressed={mood === level}
              onClick={() => setMood(level)}
              className={cn(
                "flex cursor-pointer flex-col items-center gap-2 rounded-3xl border-2 border-transparent bg-muted p-4 transition hover:-translate-y-1 focus-visible:border-primary focus-visible:outline-hidden",
                mood === level && "border-primary bg-secondary shadow-soft",
                level === 5 && "col-span-2 sm:col-span-1",
              )}
            >
              <Kodo mood={level} className="h-20" label={`Kodo ${moodLabels[level]}`} />
              <span className="text-sm font-extrabold">{moodLabels[level]}</span>
            </button>
          ))}
        </div>

        <h3 className="mt-8 text-base">
          Apa yang kamu rasakan? <span className="font-semibold text-muted-foreground">(opsional)</span>
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {emotionTags.map((tag) => (
            <button
              key={tag}
              type="button"
              aria-pressed={tags.includes(tag)}
              onClick={() => toggleTag(tag)}
              className={cn(
                "cursor-pointer rounded-full border-2 border-border bg-card px-4 py-1.5 text-sm font-bold transition hover:bg-secondary focus-visible:border-primary focus-visible:outline-hidden",
                tags.includes(tag) && "border-primary bg-sage text-accent-foreground",
              )}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button size="lg" onClick={save} disabled={!mood}>
            {todayEntry ? "Perbarui catatan hari ini" : "Simpan catatan hari ini"}
          </Button>
          {todayEntry && (
            <p className="text-sm text-muted-foreground">
              Tersimpan hari ini: <strong>{moodLabels[todayEntry.mood]}</strong>
            </p>
          )}
        </div>
      </section>

      <section className="mt-8 rounded-3xl border bg-card p-5 shadow-soft sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl">Grafik 30 hari terakhir</h2>
            <p className="text-sm text-muted-foreground">Skala 1 (sangat buruk) sampai 5 (sangat baik).</p>
          </div>
          <p className="rounded-full bg-butter px-4 py-1.5 text-sm font-extrabold text-accent-foreground">
            Rata-rata {average.toFixed(1).replace(".", ",")} / 5
          </p>
        </div>

        <ChartContainer config={chartConfig} className="mt-6 aspect-auto h-64 w-full sm:h-80">
          <LineChart data={chartData} margin={{ left: -16, right: 12, top: 8 }}>
            <CartesianGrid vertical={false} strokeDasharray="4 4" />
            <XAxis dataKey="tanggal" tickLine={false} axisLine={false} tickMargin={8} minTickGap={28} />
            <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              dataKey="mood"
              type="monotone"
              stroke="var(--color-mood)"
              strokeWidth={3}
              dot={{ r: 3, fill: "var(--color-mood)" }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ChartContainer>

        <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-bold text-muted-foreground">
          {MOOD_LEVELS.map((level) => (
            <li key={level} className="flex items-center gap-1.5">
              <Kodo mood={level} className="h-6" label="" />
              {level} · {moodLabels[level]}
            </li>
          ))}
        </ul>
        <p className="mt-5 rounded-2xl bg-muted px-4 py-3 text-sm text-muted-foreground">
          Grafik ini membantu kamu merefleksikan diri, bukan untuk mendiagnosis kondisi apa pun.
        </p>
      </section>
    </div>
  );
}
