import { cn } from "@/lib/utils";

const tones = {
  "Akan datang": "bg-sky",
  Selesai: "bg-sage",
  Dibatalkan: "bg-blush",
  Menunggu: "bg-butter",
  Disetujui: "bg-sage",
  Ditolak: "bg-blush",
} as const;

export function StatusBadge({ status, className }: { status: keyof typeof tones; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-extrabold text-accent-foreground",
        tones[status],
        className,
      )}
    >
      {status}
    </span>
  );
}
