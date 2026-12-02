import Image from "next/image";

export function SchoolBackdrop() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-slate-900">
      <Image
        src="/school-bg.jpg"
        alt=""
        fill
        priority
        className="object-cover object-center opacity-45"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-slate-950/50" />
    </div>
  );
}
