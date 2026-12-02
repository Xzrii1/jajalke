"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSiswaStats, type SiswaStats } from "@/app/actions/transaksi";
import { Alert, Card, Spinner } from "@/components/ui";
import { LiveClock } from "@/components/live-clock";
import { formatRupiah } from "@/lib/utils";

export default function SiswaDashboard() {
  const [stats, setStats] = useState<SiswaStats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getSiswaStats().then((res) => {
      if (cancelled) return;
      if (res.error) setError(res.error);
      else setStats(res.data ?? null);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <Spinner label="Memuat dashboard..." />;

  return (
    <div className="anim-rise space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-medium tracking-tight text-violet-950 sm:text-3xl">
            Halo, {stats?.user.nama_lengkap.split(" ")[0] ?? "Siswa"}
          </h1>
          <p className="mt-1 text-sm text-violet-600">
            {stats?.user.kelas
              ? `Kelas ${stats.user.kelas}${stats.user.no_induk ? ` · NIS ${stats.user.no_induk}` : ""}`
              : "Anggota perpustakaan sekolah."}
          </p>
        </div>
        <LiveClock />
      </div>

      {error && <Alert kind="info">{error}</Alert>}

      {stats && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <Link href="/siswa/transaksi">
            <Card className="card-lift h-full hover:border-violet-300">
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-600">
                Buku Dipinjam
              </p>
              <p className="mt-1.5 text-3xl font-semibold tracking-tight text-violet-950">
                {stats.aktif}
              </p>
            </Card>
          </Link>
          <Link href="/siswa/transaksi">
            <Card className="card-lift h-full hover:border-amber-300">
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-600">
                Menunggu Persetujuan
              </p>
              <p className="mt-1.5 text-3xl font-semibold tracking-tight text-amber-700">
                {stats.pending}
              </p>
            </Card>
          </Link>
          <Link href="/siswa/transaksi">
            <Card className="card-lift h-full hover:border-rose-300">
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-600">
                Terlambat
              </p>
              <p className="mt-1.5 text-3xl font-semibold tracking-tight text-violet-950">
                {stats.terlambat}
              </p>
            </Card>
          </Link>
          <Link href="/siswa/buku">
            <Card className="card-lift h-full hover:border-emerald-300">
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-600">
                Koleksi Buku
              </p>
              <p className="mt-1.5 text-sm font-semibold text-emerald-700">
                Cari &amp; Pinjam →
              </p>
            </Card>
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-violet-600">
            Langkah meminjam buku
          </h2>
          <ol className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-violet-700">
            <li>Buka menu <b className="font-semibold text-violet-900">Cari Buku</b> dan cari buku yang kamu mau.</li>
            <li>Masukkan lama pinjam (jumlah hari, maks. 30) lalu klik <b className="font-semibold text-violet-900">Ajukan</b>.</li>
            <li>Permintaanmu berstatus <b className="font-semibold text-amber-700">Menunggu Persetujuan</b> sampai disetujui petugas/admin.</li>
            <li>Setelah disetujui, kembalikan melalui menu <b className="font-semibold text-violet-900">Peminjaman Saya</b> lalu klik <b className="font-semibold text-violet-900">Ajukan Kembali</b>.</li>
            <li>Pengembalianmu juga butuh persetujuan petugas/admin, lalu stok buku baru dihitung kembali.</li>
          </ol>
        </Card>
        <Card>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-violet-600">
            Aturan denda
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-violet-700">
            Keterlambatan pengembalian dikenakan denda{" "}
            <b className="font-semibold text-violet-900">
              {formatRupiah(stats?.dendaPerHari ?? 0)} per hari
            </b>{" "}
            dihitung sejak lewat tanggal jatuh tempo sampai buku dikembalikan.
          </p>
        </Card>
      </div>
    </div>
  );
}