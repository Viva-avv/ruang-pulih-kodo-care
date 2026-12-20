import type { Applicant, ApplicantStatus, MoodEntry, Psychologist, Session } from "./mock-data";

/** Approve or reject one applicant; everyone else stays as they were. */
export function setApplicantStatus(
  applicants: Applicant[],
  id: string,
  status: ApplicantStatus,
): Applicant[] {
  return applicants.map((applicant) => (applicant.id === id ? { ...applicant, status } : applicant));
}

/** A new booking always starts as an upcoming session at the psychologist's price. */
export function addBooking(
  sessions: Session[],
  booking: { psychologist: Psychologist; date: string; time: string },
): Session[] {
  const session: Session = {
    id: `ses-${sessions.length + 1}-${booking.date}-${booking.time}`,
    psychologistId: booking.psychologist.id,
    psychologistName: booking.psychologist.name,
    date: booking.date,
    time: booking.time,
    method: "Video call",
    price: booking.psychologist.price,
    status: "Akan datang",
  };
  return [session, ...sessions];
}

/** One mood per day: saving again on the same date replaces that day's entry. */
export function saveMood(entries: MoodEntry[], entry: MoodEntry): MoodEntry[] {
  const others = entries.filter((existing) => existing.date !== entry.date);
  return [...others, entry].sort((a, b) => a.date.localeCompare(b.date)).slice(-30);
}
