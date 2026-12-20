import { cn } from "@/lib/utils";

export type MoodLevel = 1 | 2 | 3 | 4 | 5;

const moodFill: Record<MoodLevel, string> = {
  1: "var(--mood-1)",
  2: "var(--mood-2)",
  3: "var(--mood-3)",
  4: "var(--mood-4)",
  5: "var(--mood-5)",
};

const BODY =
  "M40 62 C38 30 80 24 88 48 C96 44 104 44 112 48 C120 24 162 30 160 62 C186 92 192 132 176 152 C160 172 40 172 24 152 C8 132 14 92 40 62 Z";

type KodoProps = {
  /** Mood face 1 (sangat buruk) to 5 (sangat baik). Without it, Kodo is his usual green self. */
  mood?: MoodLevel;
  className?: string;
  label?: string;
};

export function Kodo({ mood, className, label }: KodoProps) {
  const face: MoodLevel = mood ?? 4;
  const fill = mood ? moodFill[mood] : "var(--kodo)";
  const ink = "var(--kodo-ink)";
  const openEyes = face === 2 || face === 3 || face === 4;

  return (
    <svg
      viewBox="0 0 200 180"
      className={cn("h-24 w-auto", className)}
      role="img"
      aria-label={label ?? "Kodo si katak"}
    >
      <path d={BODY} transform="translate(5 4)" fill="var(--kodo-shade)" opacity={mood ? 0.35 : 1} />
      <path d={BODY} fill={fill} stroke={ink} strokeWidth="3.5" strokeLinejoin="round" />

      {openEyes && (
        <>
          <circle cx="66" cy="64" r="10" fill={ink} />
          <circle cx="134" cy="64" r="10" fill={ink} />
          <circle cx="63" cy="60" r="3" fill="var(--card)" />
          <circle cx="131" cy="60" r="3" fill="var(--card)" />
        </>
      )}
      {face === 1 && (
        <>
          <path d="M56 60 q10 10 20 0" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
          <path d="M124 60 q10 10 20 0" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
          <path d="M60 74 q-6 10 0 14 q6 -4 0 -14 z" fill="var(--chart-2)" stroke={ink} strokeWidth="2" />
        </>
      )}
      {face === 5 && (
        <>
          <path d="M56 68 q10 -13 20 0" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
          <path d="M124 68 q10 -13 20 0" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
        </>
      )}

      {(face === 4 || face === 5) && (
        <>
          <ellipse cx="46" cy="86" rx="9" ry="6" fill="var(--blush-deep)" opacity="0.75" />
          <ellipse cx="154" cy="86" rx="9" ry="6" fill="var(--blush-deep)" opacity="0.75" />
        </>
      )}

      {face === 1 && (
        <path d="M86 86 q14 -12 28 0" fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
      )}
      {face === 2 && (
        <path d="M89 82 q11 -8 22 0" fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
      )}
      {face === 3 && (
        <path d="M89 79 h22" fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
      )}
      {face === 4 && (
        <path
          d="M88 74 q6 9 12 0 q6 9 12 0"
          fill="none"
          stroke={ink}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {face === 5 && (
        <path
          d="M84 76 q16 20 32 0 z"
          fill="var(--blush-deep)"
          stroke={ink}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      )}

      <path d="M58 110 q-6 20 10 24" fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M142 110 q6 20 -10 24" fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
