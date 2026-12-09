import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 22, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const HomeIcon = (p: IconProps) => <Svg {...p}><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" /></Svg>;
export const SearchIcon = (p: IconProps) => <Svg {...p}><circle cx="11" cy="11" r="6" /><path d="M20 20l-4-4" /></Svg>;
export const BookmarkIcon = (p: IconProps) => <Svg {...p}><path d="M6 3h12v18l-6-4-6 4z" /></Svg>;
export const UserIcon = (p: IconProps) => <Svg {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></Svg>;
export const PlusIcon = (p: IconProps) => <Svg strokeWidth={2.4} {...p}><path d="M12 5v14M5 12h14" /></Svg>;
export const BellIcon = (p: IconProps) => <Svg {...p}><path d="M6 16V11a6 6 0 0112 0v5l2 2H4z" /><path d="M10 20a2 2 0 004 0" /></Svg>;
export const BackIcon = (p: IconProps) => <Svg strokeWidth={2} {...p}><path d="M9 6l6 6-6 6" /></Svg>;
export const CloseIcon = (p: IconProps) => <Svg strokeWidth={2} {...p}><path d="M6 6l12 12M18 6L6 18" /></Svg>;
export const HeartIcon = (p: IconProps) => <Svg strokeWidth={1.8} {...p}><path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z" /></Svg>;
export const CommentIcon = (p: IconProps) => <Svg strokeWidth={1.8} {...p}><path d="M4 5h16v11H9l-5 4z" /></Svg>;
export const ShareIcon = (p: IconProps) => <Svg strokeWidth={1.8} {...p}><path d="M4 12l16-8-6 16-3-7z" /></Svg>;
export const MediaAddIcon = (p: IconProps) => <Svg strokeWidth={1.8} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M12 9v6M9 12h6" /></Svg>;
export const PlayIcon = ({ size = 24, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M8 5v14l11-7z" />
  </svg>
);
