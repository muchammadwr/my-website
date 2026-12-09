import { useState } from "react";
import { SITE_META } from "@/data/profile";

interface BrandLogoProps {
  showName?: boolean;
  name?: string;
}

export function BrandLogo({
  showName = true,
  name = SITE_META.brandName,
}: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href="#home"
      className="group inline-flex items-center gap-2.5 focus-visible:outline-none"
      aria-label={`${SITE_META.fullName} Home`}
    >
      <span className="inline-flex size-9 items-center justify-center overflow-hidden rounded-lg transition-transform duration-200 group-hover:scale-105">
        {!imgError ? (
          <img
            src={SITE_META.logoSrc}
            alt="Logo WH"
            className="size-full object-contain"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="flex size-full items-center justify-center rounded-lg bg-primary font-mono text-xs font-bold tracking-wider text-primary-foreground shadow-xs">
            WH
          </span>
        )}
      </span>
      {showName && (
        <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground transition-colors group-hover:text-foreground">
          {name}
        </span>
      )}
    </a>
  );
}
