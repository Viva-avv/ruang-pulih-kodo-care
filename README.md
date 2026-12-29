# Ruang Pulih Kodo Care

Build a web app called "Ruang Pulih", an online psychologist consultation and mental wellness platform for Indonesian users. Language: Indonesian. Design: cute frog theme, soft pastel colors (sage #cfe3c8, mint #e6f2e0, cream #fbf8ee, blush #f4d3d3, sky #d3e6ee, butter #f8ebc0, text #4a5d4f), Nunito font, very rounded corners (24-32px), a chubby round frog mascot named "Kodo", responsive for desktop and mobile. Use mock data only (no real backend).

Role selector on the login page: "Masuk sebagai Client" or "Masuk sebagai Admin" (mock auth).

CLIENT pages:
1. Dashboard: greeting with Kodo, menu cards (Pantau suasana hati, Cari psikolog, Riwayat sesi).
2. Pantau Suasana Hati: choose from 5 colorful frog mood faces (Sangat buruk to Sangat baik), optional emotion tags, a 30-day mood chart with mock data.
3. Cari Psikolog: list of 6 mock psychologists with photo, specialty, price, a "Terverifikasi" badge, and a "Book" button with a schedule picker.
4. Riwayat Sesi: table of past and upcoming sessions (mock).

ADMIN pages:
5. Verifikasi Psikolog: table of mock applicants with status (Menunggu, Disetujui, Ditolak), a detail view with mock document previews (ijazah, STR, SIPP), and Approve/Reject buttons that update the status.
6. Statistik: cards and charts for total users, total sessions, and mood trends (mock data).

Footer on every page: "Layanan ini bukan layanan darurat. Jika Anda dalam bahaya, hubungi 119 ext. 8 atau 112." Add a note that the app is a self-reflection tool, not a diagnosis.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://ruang-pulih-kodo-care.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/7eabd510-bbc1-46b0-8c8b-78ac2a33fb8c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
