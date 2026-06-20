import type { IconType } from "react-icons";
import { SiApplepodcasts, SiRss, SiSpotify, SiYoutube } from "react-icons/si";

type PlatformIconProps = {
  icon: string;
  className?: string;
};

const icons: Record<string, IconType> = {
  spotify: SiSpotify,
  apple: SiApplepodcasts,
  youtube: SiYoutube,
  rss: SiRss,
};

export function PlatformIcon({ icon, className = "h-[18px] w-[18px]" }: PlatformIconProps) {
  const Icon = icons[icon] ?? SiRss;
  return <Icon className={className} aria-hidden />;
}
