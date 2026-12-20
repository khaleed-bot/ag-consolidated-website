import Image from "next/image";

export default function Logo({
  className = "",
  priority = false,
  src = "/logo/horizontal-logo.png",
  alt = "A&G Branding",
  width = 1774,
  height = 887,
  inverted = false,
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      unoptimized
      className={`object-contain ${inverted ? "brightness-0 invert" : ""} ${className}`.trim()}
    />
  );
}
