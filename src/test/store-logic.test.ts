import { describe, expect, it } from "vitest";

import { applicantSeed, psychologists, type MoodEntry } from "@/lib/mock-data";
import { addBooking, saveMood, setApplicantStatus } from "@/lib/store-logic";

describe("psychologist verification", () => {
  it("approving an applicant changes only that applicant to Disetujui", () => {
    const result = setApplicantStatus(applicantSeed, "app-1", "Disetujui");

    expect(result.find((a) => a.id === "app-1")?.status).toBe("Disetujui");
    expect(result.find((a) => a.id === "app-2")?.status).toBe("Menunggu");
  });

  it("rejecting an applicant changes their status to Ditolak", () => {
    const result = setApplicantStatus(applicantSeed, "app-2", "Ditolak");

    expect(result.find((a) => a.id === "app-2")?.status).toBe("Ditolak");
  });
});

describe("booking", () => {
  it("adds the booked slot as an upcoming session", () => {
    const psychologist = psychologists[0]!;
    const result = addBooking([], { psychologist, date: "2027-01-05", time: "10:30" });

    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject({
      psychologistName: psychologist.name,
      date: "2027-01-05",
      time: "10:30",
      status: "Akan datang",
      price: psychologist.price,
    });
  });
});

describe("mood tracking", () => {
  it("keeps one mood per day, replacing an earlier entry for the same date", () => {
    const first: MoodEntry = { date: "2026-12-20", mood: 2, tags: ["Lelah"] };
    const second: MoodEntry = { date: "2026-12-20", mood: 4, tags: ["Lega"] };

    const result = saveMood(saveMood([], first), second);

    expect(result).toEqual([second]);
  });
});
