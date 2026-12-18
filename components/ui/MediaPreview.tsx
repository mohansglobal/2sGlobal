"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

interface MediaPreviewProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  fallbackLabel?: string;
}

export function MediaPreview({
  src,
  alt,
  sizes,
  priority = false,
  className = "object-cover",
  fallbackLabel,
}: MediaPreviewProps) {
  const [hasError, setHasError] = useState(false);
  const isRemote = src.startsWith("http://") || src.startsWith("https://");
  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex flex-col items-center justify-center gap-xs bg-canvas-deep text-muted p-md text-center"
      >
        <Icon name="deployed_code" className="w-[24px] h-[24px] text-primary" />
        {fallbackLabel ? (
          <span className="font-caption text-caption text-muted">{fallbackLabel}</span>
        ) : null}
      </div>
    );
  }
  
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={isRemote}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
