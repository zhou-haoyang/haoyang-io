import Image from "next/image";

interface PlaceholderProps {
  /** className for sizing (e.g. "photo", "fig", "thumb"). */
  className: string;
  /** Caption shown inside the empty box. */
  label: string;
  /** Optional image under /public; when set, renders the image instead. */
  src?: string;
  alt?: string;
}

/**
 * Wireframe "X" box used wherever an image hasn't been supplied yet.
 * Pass `src` to swap in a real image (basePath-aware via next/image).
 */
export default function Placeholder({ className, label, src, alt }: PlaceholderProps) {
  if (src) {
    return (
      <div className={`${className} relative overflow-hidden`}>
        <Image src={src} alt={alt ?? label} fill style={{ objectFit: "cover" }} />
      </div>
    );
  }
  return (
    <div className={`${className} ph`}>
      <span>{label}</span>
    </div>
  );
}
