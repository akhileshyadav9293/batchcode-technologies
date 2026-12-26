"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function BrandLogo({
  size = 60,
  priority = false,
  theme = "auto",
}) {
  const [darkTheme, setDarkTheme] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setDarkTheme(root.dataset.theme === "dark");
    const observer = new MutationObserver(syncTheme);

    syncTheme();
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  const useDarkLogo = theme === "dark" || (theme === "auto" && darkTheme);

  return (
    <div className="inline-flex items-center gap-2">
      <Image
        src={
          useDarkLogo
            ? "/assets/logo/updated-brand/BatchCodeTechnologiesLogo-dark.svg"
            : "/assets/logo/updated-brand/BatchCodeTechnologiesLogo-light.svg"
        }
        alt="BatchCode Technologies logo"
        width={Math.round((size * 1060) / 333)}
        height={size}
        priority={priority}
        fetchPriority={priority ? "high" : "auto"}
      />
    </div>
  );
}
