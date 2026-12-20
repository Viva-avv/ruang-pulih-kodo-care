import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Sprout } from "lucide-react";

import { Kodo } from "@/components/kodo";
import { useAppStore, type Role } from "@/lib/app-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ruang Pulih — Konsultasi psikolog online bersama Kodo" },
      {
        name: "description",
        content:
          "Masuk ke Ruang Pulih untuk memantau suasana hati, mencari psikolog terverifikasi, dan menjadwalkan sesi konsultasi online.",
      },
      { property: "og:title", content: "Ruang Pulih — Konsultasi psikolog online bersama Kodo" },
      {
        property: "og:description",
        content:
          "Pantau suasana hati, temukan psikolog terverifikasi, dan jadwalkan sesi konsultasi online.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { login } = useAppStore();
  const navigate = useNavigate();

  const enter = (role: Role) => {
    login(role);
    void navigate({ to: role === "client" ? "/dashboard" : "/verifikasi" });
  };

  return (
    <main className="bg-pond flex flex-1 items-center justify-center px-4 py-12 sm:py-16">
      <div className="w-full max-w-3xl text-center">
        <Kodo className="mx-auto h-36 animate-kodo-bob sm:h-44" />
        <p className="mx-auto mt-4 w-fit rounded-full bg-card px-4 py-1.5 text-sm font-bold shadow-soft">
          Hai, aku Kodo! Senang kamu mampir 🌿
        </p>
        <h1 className="mt-6 text-4xl sm:text-6xl">Ruang Pulih</h1>
        <p className="mx-auto mt-3 max-w-xl text-lg text-muted-foreground">
          Tempat yang tenang untuk mengenali perasaanmu dan berbincang dengan psikolog terverifikasi,
          kapan pun kamu siap.
        </p>

        <div className="mt-10 grid gap-4 text-left sm:grid-cols-2">
          <button
            type="button"
            onClick={() => enter("client")}
            className="group cursor-pointer rounded-3xl border-2 border-transparent bg-sage p-6 shadow-soft transition hover:-translate-y-1 hover:border-primary focus-visible:border-primary focus-visible:outline-hidden"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-card">
              <Sprout className="size-6 text-primary" aria-hidden />
            </span>
            <span className="mt-4 flex items-center gap-2 text-xl font-extrabold text-accent-foreground">
              Masuk sebagai Client
              <ArrowRight className="size-5 transition group-hover:translate-x-1" aria-hidden />
            </span>
            <span className="mt-1 block text-sm text-accent-foreground/80">
              Pantau suasana hati, cari psikolog, dan lihat riwayat sesimu.
            </span>
          </button>

          <button
            type="button"
            onClick={() => enter("admin")}
            className="group cursor-pointer rounded-3xl border-2 border-transparent bg-sky p-6 shadow-soft transition hover:-translate-y-1 hover:border-primary focus-visible:border-primary focus-visible:outline-hidden"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-card">
              <ShieldCheck className="size-6 text-primary" aria-hidden />
            </span>
            <span className="mt-4 flex items-center gap-2 text-xl font-extrabold text-accent-foreground">
              Masuk sebagai Admin
              <ArrowRight className="size-5 transition group-hover:translate-x-1" aria-hidden />
            </span>
            <span className="mt-1 block text-sm text-accent-foreground/80">
              Verifikasi psikolog dan lihat statistik platform.
            </span>
          </button>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          Ini versi demo: tidak perlu kata sandi, cukup pilih peranmu.
        </p>
      </div>
    </main>
  );
}
