import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * Fill-style next/image inside a sized, overflow-hidden wrapper.
 * The caller controls the wrapper size via `className`.
 */
export default function CmsImage({
  src,
  alt,
  sizes,
  className,
  imgClassName,
  priority,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", imgClassName)}
      />
    </div>
  );
}
