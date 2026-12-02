"use client";

import { WhatsAppButton } from "@/components/whatsapp-button";
import { useState } from "react";
import { AuthShell } from "@/components/auth-shell";
import { LoginForm } from "@/components/login-form";

export function LoginPageContent({
  registered,
  next,
}: {
  registered?: string;
  next?: string;
}) {
  const [role, setRole] = useState<"siswa" | "petugas" | "admin">("siswa");

  return (
    <AuthShell
      title="Selamat datang kembali"
      subtitle={
        <>
          Masuk ke perpustakaan digital sekolahmu untuk melihat buku, pinjaman, dan denda.
        </>
      }
      footerHref="/"
      footerLabel="Kembali ke beranda"
    >
      <LoginForm
        registered={registered}
        next={next}
        role={role}
        setRole={setRole}
      />
      <div className="mt-4 text-center">
        <WhatsAppButton
          label="Butuh bantuan? Hubungi kami via WhatsApp"
          className="w-full max-w-md"
        />
      </div>
    </AuthShell>
  );
}
