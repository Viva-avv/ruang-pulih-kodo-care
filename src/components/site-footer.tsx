import { HeartHandshake, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t bg-mint/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm sm:px-6">
        <p className="flex items-start gap-2 font-bold text-foreground">
          <Phone className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>
            Layanan ini bukan layanan darurat. Jika Anda dalam bahaya, hubungi 119 ext. 8 atau 112.
          </span>
        </p>
        <p className="flex items-start gap-2 text-muted-foreground">
          <HeartHandshake className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>
            Ruang Pulih adalah alat bantu refleksi diri, bukan alat diagnosis dan bukan pengganti
            penanganan profesional.
          </span>
        </p>
        <p className="text-xs text-muted-foreground">
          © 2026 Ruang Pulih · Versi demo dengan data contoh
        </p>
      </div>
    </footer>
  );
}
