import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { OpenBook } from "@/components/open-book";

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
      className="clay anim-rise rounded-3xl p-5 text-left"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
        {icon}
      </span>
      <h3 className="mt-3 font-display text-base font-semibold text-violet-950">
        {title}
      </h3>
      <p className="mt-1 text-sm leading-relaxed text-violet-700">{desc}</p>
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
      className="clay anim-rise rounded-3xl p-5 text-left"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-600 font-display text-sm font-semibold text-white">
        {step}
      </span>
      <h3 className="mt-3 font-display text-base font-semibold text-violet-950">
        {title}
      </h3>
      <p className="mt-1 text-sm leading-relaxed text-violet-700">{desc}</p>
    </div>
  );
}

export default async function Home() {
  const session = await getSession();
  if (session) {
    redirect(session.role === "admin" ? "/admin/dashboard" : "/siswa/dashboard");
  }

  return (
    <div className="relative flex flex-1 flex-col items-center overflow-hidden bg-violet-50 px-4 py-10 sm:py-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-28 top-0 h-80 w-80 rounded-full bg-violet-200/70" />
        <div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-orange-200/50" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-violet-100" />
      </div>

      <main className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4">
        <div className="anim-rise text-center lg:text-left">
          <h1 className="text-balance font-display text-4xl font-semibold leading-tight text-violet-950 sm:text-6xl">
            Baca lebih banyak,{" "}
            <span className="text-violet-600">pinjam lebih mudah.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-violet-800 sm:text-lg lg:mx-0">
            Kelola koleksi, anggota, dan transaksi peminjaman perpustakaan sekolah
            dalam satu tempat yang rapi.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <Link
              href="/login"
              className="clay-btn inline-flex h-12 w-full items-center justify-center rounded-2xl bg-orange-400 px-7 text-sm font-semibold text-violet-950 hover:bg-orange-300 sm:w-auto"
            >
              Masuk
            </Link>
            <Link
              href="/daftar"
              className="clay-btn inline-flex h-12 w-full items-center justify-center rounded-2xl bg-white px-7 text-sm font-semibold text-violet-900 hover:bg-violet-50 sm:w-auto"
            >
              Daftar sebagai Siswa
            </Link>
          </div>
        </div>

        <div className="anim-rise" style={{ animationDelay: "220ms" }}>
          <OpenBook />
        </div>
      </main>

      <section className="relative mx-auto mt-14 w-full max-w-5xl">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {features.map((f, i) => (
            <FeatureCard
              key={f.title}
              icon={f.icon}
              title={f.title}
              desc={f.desc}
              delay={`${340 + i * 90}ms`}
            />
          ))}
        </div>
      </section>

      <section
        style={{ animationDelay: "620ms" }}
        className="relative mx-auto mt-8 w-full max-w-5xl"
      >
        <div className="anim-rise text-center">
          <h2 className="font-display text-2xl font-semibold text-violet-950 sm:text-3xl">
            Prosedur Peminjaman
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-violet-700">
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
          <div className="clay flex flex-col justify-center rounded-3xl bg-amber-50 p-5 text-left">
            <p className="text-sm leading-relaxed text-amber-900">
              Keterlambatan pengembalian dikenakan{" "}
              <b className="font-semibold">denda otomatis</b> per hari sampai
              buku dikembalikan.
            </p>
          </div>
        </div>
      </section>

      <section className="clay relative mx-auto mt-10 w-full max-w-5xl rounded-3xl bg-violet-600 p-8 text-center">
        <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
          Siap mulai membaca?
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-violet-100">
          Masuk ke akunmu atau daftar sebagai siswa untuk meminjam buku pertama.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/login"
            className="clay-btn inline-flex h-12 w-full items-center justify-center rounded-2xl bg-orange-400 px-7 text-sm font-semibold text-violet-950 hover:bg-orange-300 sm:w-auto"
          >
            Masuk
          </Link>
          <Link
            href="/daftar"
            className="clay-btn inline-flex h-12 w-full items-center justify-center rounded-2xl bg-white px-7 text-sm font-semibold text-violet-900 hover:bg-violet-50 sm:w-auto"
          >
            Daftar Siswa
          </Link>
        </div>
      </section>
    </div>
  );
}
