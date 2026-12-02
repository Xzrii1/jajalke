"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/actions/auth";

export interface NavLink {
  href: string;
  label: string;
}

export function AppNav({
  brand,
  links,
  userLabel,
  roleLabel,
  guest = false,
}: {
  brand: string;
  links: NavLink[];
  userLabel: string;
  roleLabel?: string;
  guest?: boolean;
}) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-3 z-40 px-3 sm:px-6">
      <div className="clay mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl px-4 py-2.5">
        <Link href={links[0]?.href ?? "/"} className="flex min-h-11 items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/icon.png"
            alt=""
            width="24"
            height="24"
            className="h-8 w-8 rounded-xl object-cover"
          />
          <span className="font-display text-base font-semibold tracking-tight text-violet-950">
            {brand}
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-medium transition ${
                isActive(link.href)
                  ? "bg-violet-600 text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.2),inset_0_-3px_0_rgba(76,29,149,0.25)]"
                  : "text-violet-800 hover:bg-violet-50 hover:text-violet-950"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <div className="text-sm font-semibold text-violet-950">{userLabel}</div>
            <div className="text-xs text-violet-700">
              {roleLabel ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2 py-0.5 font-semibold text-violet-700">
                  {roleLabel}
                </span>
              ) : (
                "Perpustakaan Sekolah"
              )}
            </div>
          </div>
          {!guest && (
            <form action={logout}>
              <button
                type="submit"
                className="clay-btn inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-white px-3.5 text-sm font-semibold text-violet-800 hover:bg-violet-50"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                </svg>
                Keluar
              </button>
            </form>
          )}
        </div>
      </div>
    </header>
  );
}