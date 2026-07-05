import Image from "next/image";
import { cn } from "@/lib/utils";

interface PlaceholderProps {
  /** Sizing / shape utilities for the box (e.g. "aspect-[16/9] w-full rounded-lg"). */
  className?: string;
  /** Caption shown when no image is supplied. */
  label: string;
  /** Optional image under /public; when set, renders the image instead. */
  src?: string;
  alt?: string;
  /**
   * Responsive `sizes` hint for the optimizer. Defaults assume the image sits
   * in the main content column (≤ the `side:` breakpoint it's full-width, above
   * it's capped) — override for narrower slots so no oversized variant is
   * fetched.
   */
  sizes?: string;
}

/**
 * Image slot. With `src` it renders a cover-fit, optimized next/image; without
 * one it shows a clean muted skeleton with a mono caption.
 */
export default function Placeholder({
  className,
  label,
  src,
  alt,
  sizes = "(max-width: 55rem) 100vw, 40rem",
}: PlaceholderProps) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden bg-muted", className)}>
        <Image src={src} alt={alt ?? label} fill sizes={sizes} className="object-cover" />
      </div>
    );
  }
  return (
    <div className={cn("flex items-center justify-center bg-muted", className)}>
      <span className="font-mono text-xs text-muted-foreground">{label}</span>
    </div>
  );
}
