import Image from "next/image";

/** Desktop right column — full-height lifestyle photo (hidden on mobile). */
export function DesktopAside() {
  return (
    <aside className="relative hidden overflow-hidden bg-brand-soft lg:block lg:min-h-screen">
      <Image
        src="/images/hero-eau-cuisine.webp"
        alt="Une femme boit un verre d’eau dans sa cuisine"
        fill
        priority
        sizes="50vw"
        className="object-cover object-[60%_30%]"
      />
    </aside>
  );
}
