"use client";

import type { ReactNode } from "react";
import Link from "next/link";

export function AuthShell({
  title,
  subtitle,
  children,
  footerHref,
  footerLabel,
}: {
  title: string;
  subtitle: ReactNode;
  children: ReactNode;
  footerHref: string;
  footerLabel: ReactNode;
}) {
  return (
    <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-violet-50 px-4 py-12">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-violet-200/60" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-orange-200/50" />
        <div className="absolute right-1/4 top-0 h-40 w-40 rounded-full bg-violet-100" />
      </div>

      <div className="anim-rise relative w-full max-w-md">
        <div className="mb-7 text-center">
          <span
            style={{ animationDelay: "70ms" }}
            className="clay anim-rise mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-1.5"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icon.png"
              alt="Logo perpustakaan"
              width="32"
              height="32"
              className="h-full w-full rounded-xl object-cover"
            />
          </span>

          <h1
            style={{ animationDelay: "140ms" }}
            className="anim-rise mt-4 text-balance font-display text-2xl font-semibold tracking-tight text-violet-950 sm:text-3xl"
          >
            {title}
          </h1>
          <p
            style={{ animationDelay: "210ms" }}
            className="anim-rise mx-auto mt-2 max-w-sm text-sm leading-relaxed text-violet-700"
          >
            {subtitle}
          </p>
        </div>

        <div
          style={{ animationDelay: "280ms" }}
          className="clay anim-rise relative rounded-3xl p-6 sm:p-8"
        >
          {children}
        </div>

        <p
          style={{ animationDelay: "350ms" }}
          className="anim-rise mt-6 text-center text-sm text-violet-700"
        >
          <Link
            href={footerHref}
            className="font-semibold text-violet-900 underline decoration-violet-300 underline-offset-4 transition hover:decoration-violet-700"
          >
            {footerLabel}
          </Link>
        </p>
      </div>
    </div>
  );
}
