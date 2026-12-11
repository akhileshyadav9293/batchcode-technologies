import Image from "next/image";

export default function BrandLogo({ size = 60 }) {
  return (
    <div className="inline-flex items-center gap-2">
      <Image
        src="assets/logo/BatchCodeTechnologiesLogo.svg"
        alt="BatchCode Technologies — Ideas Code Impact"
        width={Math.round((size * 1200) / 420)}
        height={size}
        priority
      />
    </div>
  );
}