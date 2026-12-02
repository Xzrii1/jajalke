import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { SchoolBackdrop } from "@/components/school-backdrop";

function FeatureCard({
  icon,
  title,
  desc,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  delay: string;
}) {
  return (
    <div
      style={{ animationDelay: delay }}
      className="anim-rise rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
        {icon}
      </span>
      <h3 className="mt-3 font-display text-base font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">{desc}</p>
    </div>
  );
}

const features = [
  {
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <circle cx="11" cy="11" r="7" />
        <path strokeLinecap="round" d="M21 21l-4.35-4.35M11 8v6M8 11h6" />
      </svg>
    ),
    title: "Cari & Pinjam",
    desc: "Telusuri koleksi buku sekolah lalu pinjam dalam beberapa klik.",
  },
  {
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 17l6-6 4 4 8-8" />
        <path strokeLinecap="round" d="M14 7h6v6" />
      </svg>
    ),
    title: "Pantau & Kembalikan",
    desc: "Lihat riwayat pinjam, jatuh tempo, dan denda secara otomatis.",
  },
  {
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M3 10h18M3 14h18M3 18h18" />
        <path strokeLinecap="round" d="M6 6l2 12M18 6l-2 12" />
      </svg>
    ),
    title: "Kelola Koleksi",
    desc: "Admin mengelola buku, anggota, dan laporan dalam satu dashboard.",
  },
];

const marqueeItems = [
  "Peminjaman Digital",
  "Denda Otomatis",
  "Katalog Online",
  "Laporan Excel / PDF",
  "Dashboard Admin",
  "Riwayat Transaksi",
  "Koleksi Sekolah",
  "Grafik & Statistik",
];

const prosedur = [
  {
    step: "01",
    title: "Cari & Pilih Buku",
    desc: "Telusuri koleksi lewat menu Cari Buku dan pilih buku yang ingin kamu pinjam.",
  },
  {
    step: "02",
    title: "Ajukan Peminjaman",
    desc: "Atur lama pinjam (maks. 30 hari) lalu klik Ajukan. Permintaan masuk ke petugas.",
  },
  {
    step: "03",
    title: "Tunggu Persetujuan",
    desc: "Petugas memverifikasi ketersediaan stok dan menyetujui permohonanmu.",
  },
  {
    step: "04",
    title: "Cetak Struk Pinjam",
    desc: "Setelah disetujui, kamu bisa mencetak struk peminjaman sebagai bukti.",
  },
  {
    step: "05",
    title: "Kembalikan Tepat Waktu",
    desc: "Ajukan kembali lewat Peminjaman Saya; pengembalian juga diverifikasi petugas.",
  },
];

function ProsedurStep({
  step,
  title,
  desc,
  delay,
}: {
  step: string;
  title: string;
  desc: string;
  delay: string;
}) {
  return (
    <div
      style={{ animationDelay: delay }}
      className="anim-rise rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 font-display text-sm font-semibold text-indigo-700">
        {step}
      </span>
      <h3 className="mt-3 font-display text-base font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">{desc}</p>
    </div>
  );
}

export default async function Home() {
  const session = await getSession();
  if (session) {
    redirect(session.role === "admin" ? "/admin/dashboard" : "/siswa/dashboard");
  }

  return (
    <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-4 py-16">
      <SchoolBackdrop />

      <main className="anim-rise relative mx-auto w-full max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-300">
          Perpustakaan Sekolah
        </p>

        <h1
          style={{ animationDelay: "90ms" }}
          className="anim-rise mt-5 text-balance font-display text-4xl font-semibold leading-tight text-white sm:text-6xl"
        >
          Perpustakaan Sekolah Digital
        </h1>

        <p
          style={{ animationDelay: "180ms" }}
          className="anim-rise mx-auto mt-6 max-w-xl px-2 text-pretty text-base leading-relaxed text-slate-200 sm:text-lg"
        >
          Sistem peminjaman buku perpustakaan sekolah, kelola koleksi, anggota,
          dan transaksi peminjaman dalam satu tempat yang rapi.
        </p>

        <div
          style={{ animationDelay: "280ms" }}
          className="anim-rise mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link
            href="/login"
            className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-indigo-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 sm:w-auto"
          >
            Masuk
          </Link>
          <Link
            href="/daftar"
            className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 sm:w-auto"
          >
            Daftar sebagai Siswa
          </Link>
        </div>
      </main>

      {/* Kartu fitur */}
      <section className="relative mx-auto mt-14 w-full max-w-5xl rounded-2xl bg-slate-50 px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {features.map((f, i) => (
          <FeatureCard key={f.title} icon={f.icon} title={f.title} desc={f.desc} delay={`${340 + i * 90}ms`} />
        ))}
        </div>
      </section>

      <section
        style={{ animationDelay: "620ms" }}
        className="relative mx-auto mt-8 w-full max-w-5xl rounded-2xl bg-white px-4 py-10 sm:px-6"
      >
        <div className="anim-rise text-center">
          <h2 className="font-display text-2xl font-semibold text-slate-900 sm:text-3xl">
            Prosedur Peminjaman
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-600">
            Alur lengkap meminjam buku di perpustakaan sekolah digital.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {prosedur.map((p, i) => (
            <ProsedurStep
              key={p.title}
              step={p.step}
              title={p.title}
              desc={p.desc}
              delay={`${680 + i * 90}ms`}
            />
          ))}
          <div
            style={{ animationDelay: "1120ms" }}
            className="anim-rise flex flex-col justify-center rounded-xl border border-amber-200 bg-amber-50 p-5 text-left"
          >
            <p className="text-sm leading-relaxed text-amber-900">
              Keterlambatan pengembalian dikenakan <b className="font-semibold">denda otomatis</b> per hari sampai buku dikembalikan.
            </p>
          </div>
        </div>
      </section>

      <div
        style={{ animationDelay: "700ms" }}
        className="anim-fade relative mx-auto mt-8 w-full max-w-5xl rounded-xl border border-slate-200 bg-white px-4 py-3"
      >
        <p className="text-center text-sm text-slate-600">{marqueeItems.join(" · ")}</p>
      </div>
    </div>
  );
}
