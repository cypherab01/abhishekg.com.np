"use client";

import { useCallback, useState } from "react";
import Image, { type ImageProps } from "next/image";

/**
 * Next gives up on a source image after 7 seconds, which multi-megabyte
 * covers can exceed. When that happens the original is loaded directly, so a
 * slow optimiser never leaves a hole where a project should be.
 */
export function CoverImage({ alt, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);

  // The error can fire before hydration, when no handler is attached yet.
  const checkOnMount = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.currentSrc && img.naturalWidth === 0) {
      setFailed(true);
    }
  }, []);

  return (
    <Image
      {...props}
      ref={checkOnMount}
      alt={alt}
      unoptimized={failed}
      onError={() => setFailed(true)}
    />
  );
}
