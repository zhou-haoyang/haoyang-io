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
}

/**
 * Image slot. With `src` it renders a cover-fit next/image (basePath-aware);
 * without one it shows a clean muted skeleton with a mono caption.
 */
export default function Placeholder({ className, label, src, alt }: PlaceholderProps) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden bg-muted", className)}>
        <Image src={src} alt={alt ?? label} fill className="object-cover" />
      </div>
    );
  }
  return (
    <div className={cn("flex items-center justify-center bg-muted", className)}>
      <span className="font-mono text-xs text-muted-foreground">{label}</span>
    </div>
  );
}
