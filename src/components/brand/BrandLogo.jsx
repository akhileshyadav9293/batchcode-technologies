import Image from "next/image";

export default function BrandLogo({ size = 60, priority = false }) {
  return (
    <div className="inline-flex items-center gap-2">
      <Image
        src="/assets/logo/batchcode-logo.webp"
        alt="BatchCode Technologies logo"
        width={Math.round((size * 971) / 313)}
        height={size}
        priority={priority}
        fetchPriority={priority ? "high" : "auto"}
      />
    </div>
  );
}
