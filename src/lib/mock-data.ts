import photo1 from "@/assets/psikolog-1.jpg.asset.json";
import photo2 from "@/assets/psikolog-2.jpg.asset.json";
import photo3 from "@/assets/psikolog-3.jpg.asset.json";
import photo4 from "@/assets/psikolog-4.jpg.asset.json";
import photo5 from "@/assets/psikolog-5.jpg.asset.json";
import photo6 from "@/assets/psikolog-6.jpg.asset.json";
import type { MoodLevel } from "@/components/kodo";

/** All data in this file is made up for the demo. */

export const CLIENT_NAME = "Nadia";

export type Psychologist = {
  id: string;
  name: string;
  specialty: string;
  topics: string[];
  price: number;
  years: number;
  rating: number;
  photo: string;
  verified: boolean;
};

export const psychologists: Psychologist[] = [
  {
    id: "psi-1",
    name: "Anindya Prameswari, M.Psi., Psikolog",
    specialty: "Kecemasan & stres",
    topics: ["Kecemasan", "Burnout", "Overthinking"],
    price: 180000,
    years: 8,
    rating: 4.9,
    photo: photo1.url,
    verified: true,
  },
  {
    id: "psi-2",
    name: "Bambang Hartono, M.Psi., Psikolog",
    specialty: "Keluarga & pernikahan",
    topics: ["Konflik keluarga", "Pernikahan", "Pengasuhan"],
    price: 250000,
    years: 17,
    rating: 4.8,
    photo: photo2.url,
    verified: true,
  },
  {
    id: "psi-3",
    name: "Clarissa Wijaya, M.Psi., Psikolog",
    specialty: "Remaja & dewasa muda",
    topics: ["Quarter-life crisis", "Kepercayaan diri", "Relasi"],
    price: 150000,
    years: 4,
    rating: 4.7,
    photo: photo3.url,
    verified: true,
  },
  {
    id: "psi-4",
    name: "Dimas Aryasatya, M.Psi., Psikolog",
    specialty: "Karier & produktivitas",
    topics: ["Stres kerja", "Karier", "Motivasi"],
    price: 165000,
    years: 6,
    rating: 4.8,
    photo: photo4.url,
    verified: true,
  },
  {
    id: "psi-5",
    name: "Maria Elisabeth Tanoto, M.Psi., Psikolog",
    specialty: "Duka & trauma",
    topics: ["Kehilangan", "Trauma", "Depresi"],
    price: 275000,
    years: 24,
    rating: 5.0,
    photo: photo5.url,
    verified: true,
  },
  {
    id: "psi-6",
    name: "Fatimah Azzahra, M.Psi., Psikolog",
    specialty: "Ibu & anak",
    topics: ["Baby blues", "Pengasuhan", "Emosi anak"],
    price: 200000,
    years: 11,
    rating: 4.9,
    photo: photo6.url,
    verified: true,
  },
];

export const TIME_SLOTS = ["09:00", "10:30", "13:00", "15:00", "19:00"] as const;

export type SessionStatus = "Akan datang" | "Selesai" | "Dibatalkan";

export type Session = {
  id: string;
  psychologistId: string;
  psychologistName: string;
  /** yyyy-MM-dd */
  date: string;
  time: string;
  method: string;
  price: number;
  status: SessionStatus;
};

/** Seed sessions, placed relative to today so the list never goes stale. */
export const sessionSeeds: {
  psychologistId: string;
  dayOffset: number;
  time: string;
  method: string;
  status: SessionStatus;
}[] = [
  { psychologistId: "psi-1", dayOffset: 10, time: "10:30", method: "Video call", status: "Akan datang" },
  { psychologistId: "psi-4", dayOffset: 3, time: "19:00", method: "Video call", status: "Akan datang" },
  { psychologistId: "psi-1", dayOffset: -5, time: "10:30", method: "Video call", status: "Selesai" },
  { psychologistId: "psi-3", dayOffset: -12, time: "15:00", method: "Chat", status: "Dibatalkan" },
  { psychologistId: "psi-1", dayOffset: -20, time: "09:00", method: "Video call", status: "Selesai" },
  { psychologistId: "psi-5", dayOffset: -31, time: "13:00", method: "Video call", status: "Selesai" },
  { psychologistId: "psi-1", dayOffset: -45, time: "10:30", method: "Chat", status: "Selesai" },
];

export const moodLabels: Record<MoodLevel, string> = {
  1: "Sangat buruk",
  2: "Buruk",
  3: "Biasa saja",
  4: "Baik",
  5: "Sangat baik",
};

export const MOOD_LEVELS: MoodLevel[] = [1, 2, 3, 4, 5];

export const emotionTags = [
  "Cemas",
  "Lelah",
  "Sedih",
  "Marah",
  "Kesepian",
  "Bingung",
  "Tenang",
  "Lega",
  "Bersyukur",
  "Semangat",
] as const;

export type MoodEntry = {
  /** yyyy-MM-dd */
  date: string;
  mood: MoodLevel;
  tags: string[];
};

/** 30 days of made-up moods, oldest first; the last one is today. */
export const moodSeed: MoodLevel[] = [
  3, 2, 3, 4, 3, 2, 2, 3, 4, 4, 3, 3, 2, 3, 4, 5, 4, 3, 3, 4, 4, 3, 2, 3, 4, 4, 5, 4, 3, 4,
];

export type ApplicantStatus = "Menunggu" | "Disetujui" | "Ditolak";

export type Applicant = {
  id: string;
  name: string;
  email: string;
  specialty: string;
  university: string;
  graduationYear: number;
  strNumber: string;
  sippNumber: string;
  city: string;
  submittedAt: string;
  status: ApplicantStatus;
};

export const applicantSeed: Applicant[] = [
  {
    id: "app-1",
    name: "Rizky Ananda Putra, M.Psi.",
    email: "rizky.ananda@contoh.id",
    specialty: "Psikologi klinis dewasa",
    university: "Universitas Indonesia",
    graduationYear: 2019,
    strNumber: "STR-PK-3174-2021-00482",
    sippNumber: "SIPP-0917-21-2-1",
    city: "Jakarta Selatan",
    submittedAt: "2026-12-18",
    status: "Menunggu",
  },
  {
    id: "app-2",
    name: "Sekar Ayu Larasati, M.Psi.",
    email: "sekar.larasati@contoh.id",
    specialty: "Psikologi anak & remaja",
    university: "Universitas Gadjah Mada",
    graduationYear: 2017,
    strNumber: "STR-PK-3404-2019-01127",
    sippNumber: "SIPP-1203-19-2-1",
    city: "Yogyakarta",
    submittedAt: "2026-12-17",
    status: "Menunggu",
  },
  {
    id: "app-3",
    name: "Yohanes Pratama, M.Psi.",
    email: "yohanes.pratama@contoh.id",
    specialty: "Psikologi industri & organisasi",
    university: "Universitas Airlangga",
    graduationYear: 2020,
    strNumber: "STR-PK-3578-2022-00761",
    sippNumber: "SIPP-0544-22-2-1",
    city: "Surabaya",
    submittedAt: "2026-12-15",
    status: "Menunggu",
  },
  {
    id: "app-4",
    name: "Nur Halimah, M.Psi.",
    email: "nur.halimah@contoh.id",
    specialty: "Psikologi keluarga",
    university: "Universitas Padjadjaran",
    graduationYear: 2015,
    strNumber: "STR-PK-3273-2017-00215",
    sippNumber: "SIPP-0788-17-2-1",
    city: "Bandung",
    submittedAt: "2026-12-11",
    status: "Disetujui",
  },
  {
    id: "app-5",
    name: "I Made Suardana, M.Psi.",
    email: "made.suardana@contoh.id",
    specialty: "Trauma & pemulihan",
    university: "Universitas Udayana",
    graduationYear: 2014,
    strNumber: "STR-PK-5171-2016-00098",
    sippNumber: "SIPP-0331-16-2-1",
    city: "Denpasar",
    submittedAt: "2026-12-09",
    status: "Disetujui",
  },
  {
    id: "app-6",
    name: "Tiara Maharani, S.Psi.",
    email: "tiara.maharani@contoh.id",
    specialty: "Konseling umum",
    university: "Universitas Diponegoro",
    graduationYear: 2023,
    strNumber: "Belum dilampirkan",
    sippNumber: "Belum dilampirkan",
    city: "Semarang",
    submittedAt: "2026-12-06",
    status: "Ditolak",
  },
  {
    id: "app-7",
    name: "Andi Faisal Makkarumpa, M.Psi.",
    email: "andi.faisal@contoh.id",
    specialty: "Adiksi & kebiasaan",
    university: "Universitas Hasanuddin",
    graduationYear: 2018,
    strNumber: "STR-PK-7371-2020-00344",
    sippNumber: "SIPP-0629-20-2-1",
    city: "Makassar",
    submittedAt: "2026-12-04",
    status: "Menunggu",
  },
  {
    id: "app-8",
    name: "Dewi Kartika Sari, M.Psi.",
    email: "dewi.kartika@contoh.id",
    specialty: "Psikologi klinis dewasa",
    university: "Universitas Sumatera Utara",
    graduationYear: 2016,
    strNumber: "STR-PK-1271-2018-00573",
    sippNumber: "SIPP-0412-18-2-1",
    city: "Medan",
    submittedAt: "2026-12-01",
    status: "Disetujui",
  },
];

export const platformStats = {
  totalUsers: 12480,
  newUsersThisMonth: 1140,
  totalSessions: 8732,
  sessionsThisMonth: 964,
  activePsychologists: 86,
  averageMood: 3.6,
};

export const monthlyGrowth = [
  { month: "Jul", pengguna: 6900, sesi: 520 },
  { month: "Agu", pengguna: 7850, sesi: 610 },
  { month: "Sep", pengguna: 8720, sesi: 705 },
  { month: "Okt", pengguna: 9980, sesi: 790 },
  { month: "Nov", pengguna: 11340, sesi: 880 },
  { month: "Des", pengguna: 12480, sesi: 964 },
];

/** Average mood of all users over the last 30 days, oldest first. */
export const platformMoodTrend = [
  3.3, 3.4, 3.2, 3.5, 3.6, 3.4, 3.3, 3.5, 3.7, 3.6, 3.4, 3.5, 3.6, 3.8, 3.7, 3.5, 3.4, 3.6, 3.7, 3.8,
  3.6, 3.5, 3.7, 3.9, 3.8, 3.6, 3.7, 3.8, 3.9, 3.7,
].map((rata, index) => ({ hari: `H-${29 - index}`, rata }));

export const moodDistribution: { mood: MoodLevel; percent: number }[] = [
  { mood: 5, percent: 18 },
  { mood: 4, percent: 34 },
  { mood: 3, percent: 27 },
  { mood: 2, percent: 14 },
  { mood: 1, percent: 7 },
];

export function formatRupiah(value: number) {
  return `Rp${new Intl.NumberFormat("id-ID").format(value)}`;
}
