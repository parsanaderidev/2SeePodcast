import Image from "next/image";

type LogoMarkProps = {
  variant?: "header" | "footer";
  className?: string;
  priority?: boolean;
};

const LOGO_WIDTH = 1024;
const LOGO_HEIGHT = 419;
const LOGO_ASPECT = LOGO_WIDTH / LOGO_HEIGHT;

const sizes = {
  header: { height: 44, width: Math.round(44 * LOGO_ASPECT) },
  footer: { height: 64, width: Math.round(64 * LOGO_ASPECT) },
} as const;

export function LogoMark({
  variant = "header",
  className = "",
  priority = false,
}: LogoMarkProps) {
  const { height, width } = sizes[variant];

  return (
    <Image
      src="/logo.png"
      alt="2See Podcast"
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      priority={priority}
      quality={95}
      sizes={`${width}px`}
      className={`block h-auto max-w-none shrink-0 object-contain ${className}`}
      style={{ width, height }}
    />
  );
}
