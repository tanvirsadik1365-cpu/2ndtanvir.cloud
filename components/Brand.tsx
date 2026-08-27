import Image from "next/image";

export default function Brand() {
  return (
    <span className="inline-flex min-w-0 items-center gap-2.5">
      <Image src="/tanvir-mark.svg" alt="" width={40} height={40} priority className="h-9 w-9 shrink-0 drop-shadow-[0_0_18px_rgba(56,189,248,0.28)]" />
      <span className="whitespace-nowrap font-heading text-base font-bold tracking-[-0.02em] text-white">
        tanvir<span className="text-primary-blue">.cloud</span>
      </span>
    </span>
  );
}
