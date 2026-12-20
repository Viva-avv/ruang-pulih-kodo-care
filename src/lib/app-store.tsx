import { addDays, format } from "date-fns";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  applicantSeed,
  moodSeed,
  psychologists,
  sessionSeeds,
  type Applicant,
  type ApplicantStatus,
  type MoodEntry,
  type Psychologist,
  type Session,
} from "./mock-data";
import { addBooking, saveMood, setApplicantStatus } from "./store-logic";

export type Role = "client" | "admin";

const ROLE_KEY = "ruang-pulih-role";

export const toDateKey = (date: Date) => format(date, "yyyy-MM-dd");

function buildSessions(today: Date): Session[] {
  return sessionSeeds.flatMap((seed, index) => {
    const psychologist = psychologists.find((item) => item.id === seed.psychologistId);
    if (!psychologist) return [];
    return [
      {
        id: `seed-${index}`,
        psychologistId: psychologist.id,
        psychologistName: psychologist.name,
        date: toDateKey(addDays(today, seed.dayOffset)),
        time: seed.time,
        method: seed.method,
        price: psychologist.price,
        status: seed.status,
      },
    ];
  });
}

function buildMoods(today: Date): MoodEntry[] {
  // Today is left empty so the client can log it themselves.
  return moodSeed.slice(0, -1).map((mood, index, list) => ({
    date: toDateKey(addDays(today, index - list.length)),
    mood,
    tags: mood <= 2 ? ["Lelah"] : mood >= 4 ? ["Tenang"] : [],
  }));
}

type AppStore = {
  ready: boolean;
  role: Role | null;
  login: (role: Role) => void;
  logout: () => void;
  sessions: Session[];
  bookSession: (booking: { psychologist: Psychologist; date: string; time: string }) => void;
  moods: MoodEntry[];
  logMood: (entry: MoodEntry) => void;
  applicants: Applicant[];
  updateApplicant: (id: string, status: ApplicantStatus) => void;
};

const AppStoreContext = createContext<AppStore | null>(null);

/** Mock, in-memory app state. Only the chosen role survives a reload. */
export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [role, setRole] = useState<Role | null>(null);
  const [sessions, setSessions] = useState<Session[]>(() => buildSessions(new Date()));
  const [moods, setMoods] = useState<MoodEntry[]>(() => buildMoods(new Date()));
  const [applicants, setApplicants] = useState<Applicant[]>(applicantSeed);

  useEffect(() => {
    const saved = window.localStorage.getItem(ROLE_KEY);
    if (saved === "client" || saved === "admin") setRole(saved);
    setReady(true);
  }, []);

  const login = useCallback((next: Role) => {
    window.localStorage.setItem(ROLE_KEY, next);
    setRole(next);
  }, []);

  const logout = useCallback(() => {
    window.localStorage.removeItem(ROLE_KEY);
    setRole(null);
  }, []);

  const bookSession = useCallback<AppStore["bookSession"]>((booking) => {
    setSessions((current) => addBooking(current, booking));
  }, []);

  const logMood = useCallback((entry: MoodEntry) => {
    setMoods((current) => saveMood(current, entry));
  }, []);

  const updateApplicant = useCallback((id: string, status: ApplicantStatus) => {
    setApplicants((current) => setApplicantStatus(current, id, status));
  }, []);

  const value = useMemo<AppStore>(
    () => ({
      ready,
      role,
      login,
      logout,
      sessions,
      bookSession,
      moods,
      logMood,
      applicants,
      updateApplicant,
    }),
    [ready, role, login, logout, sessions, bookSession, moods, logMood, applicants, updateApplicant],
  );

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore() {
  const store = useContext(AppStoreContext);
  if (!store) throw new Error("useAppStore must be used inside <AppStoreProvider>");
  return store;
}
