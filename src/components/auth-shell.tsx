"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { SchoolBackdrop } from "./school-backdrop";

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
    <div className="relative flex flex-1 items-center justify-center px-4 py-12">
      <SchoolBackdrop />

      <div className="anim-rise relative w-full max-w-md">
        <div className="mb-7 text-center">
          <span
            style={{ animationDelay: "70ms" }}
            className="anim-rise mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-slate-200"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icon.png"
              alt="Logo perpustakaan"
              width="32"
              height="32"
              className="h-full w-full rounded-lg object-cover"
            />
          </span>

          <h1
            style={{ animationDelay: "140ms" }}
            className="anim-rise mt-4 text-balance font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            {title}
          </h1>
          <p
            style={{ animationDelay: "210ms" }}
            className="anim-rise mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-300"
          >
            {subtitle}
          </p>
        </div>

        <div
          style={{ animationDelay: "280ms" }}
          className="anim-rise panel relative rounded-2xl p-6 sm:p-8"
        >
          {children}
        </div>

        <p
          style={{ animationDelay: "350ms" }}
          className="anim-rise mt-6 text-center text-sm text-slate-300"
        >
          <Link
            href={footerHref}
            className="font-semibold text-white underline decoration-slate-400 underline-offset-4 transition hover:decoration-white"
          >
            {footerLabel}
          </Link>
        </p>
      </div>
    </div>
  );
}
