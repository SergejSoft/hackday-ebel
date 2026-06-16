import type { CSSProperties } from 'react';

type IconName =
  | 'car'
  | 'train'
  | 'bus'
  | 'info'
  | 'stethoscope'
  | 'calendar'
  | 'leaf'
  | 'utensils'
  | 'sparkles'
  | 'waves'
  | 'music'
  | 'lotus'
  | 'phone'
  | 'mapPin'
  | 'check'
  | 'chevronRight'
  | 'share'
  | 'download'
  | 'qr'
  | 'clock'
  | 'home'
  | 'parking'
  | 'compass'
  | 'forkKnife'
  | 'clipboard'
  | 'bell'
  | 'arrowLeft'
  | 'mail'
  | 'message'
  | 'globe';

const paths: Record<IconName, string> = {
  car: 'M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11m-14 0h14m-14 0a2 2 0 0 0-2 2v3h2m14-5a2 2 0 0 1 2 2v3h-2m-12 0h10m-10 0v2m10-2v2M7 16h.01M17 16h.01',
  train:
    'M8 4h8a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zm-1 9h10M9 17l-2 3m8-3l2 3M9 8h6',
  bus: 'M6 4h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 9h12M8 17v2m8-2v2M8 8h8',
  info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm0-11v5m0-8h.01',
  stethoscope:
    'M6 3v5a4 4 0 0 0 8 0V3M5 3h2m5 0h2m-4 12v2a4 4 0 0 0 8 0v-1m0-3a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  calendar:
    'M7 3v3m10-3v3M4 8h16M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z',
  leaf: 'M4 20c0-8 6-14 16-14 0 10-6 14-14 14m-2 0c2-6 5-9 9-11',
  utensils: 'M5 3v8a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 2-3 5s1 4 3 4v9',
  sparkles:
    'M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3zm6 9l.9 2.1L21 15l-2.1.9L18 18l-.9-2.1L15 15l2.1-.9L18 12z',
  waves:
    'M3 8c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 2-2M3 13c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2M3 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2',
  music: 'M9 18V5l10-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm10-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  lotus:
    'M12 21c-5 0-8-3-8-6 2-1 4-1 5 0 0-3 1-6 3-8 2 2 3 5 3 8 1-1 3-1 5 0 0 3-3 6-8 6z',
  phone:
    'M5 4h3l2 5-2 1a11 11 0 0 0 5 5l1-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  mapPin: 'M12 22s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  check: 'M5 13l4 4L19 7',
  chevronRight: 'M9 6l6 6-6 6',
  share: 'M16 6l-4-4-4 4m4-4v14M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7',
  download: 'M12 3v12m0 0l4-4m-4 4l-4-4M5 17v2a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2',
  qr: 'M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 3h3m-3 3h6m0-6v6',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm0-16v6l4 2',
  home: 'M4 11l8-7 8 7M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9',
  parking:
    'M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm4 13V7h3.5a3 3 0 0 1 0 6H9',
  compass: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm3.5-13.5l-2 5-5 2 2-5 5-2z',
  forkKnife: 'M5 3v7a2 2 0 0 0 4 0V3M7 10v11M16 3c-1.5 0-2.5 2-2.5 4.5S15 12 16 12v9',
  clipboard:
    'M9 4h6v3H9V4zm-2 1H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-1M9 12h6m-6 4h4',
  bell: 'M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6zm4 10a2 2 0 0 0 4 0',
  arrowLeft: 'M19 12H5m0 0l6-6m-6 6l6 6',
  mail: 'M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zm0 1l8 6 8-6',
  message:
    'M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H8l-4 4V6a1 1 0 0 1 1-1z',
  globe:
    'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm0 0c3 0 5-4.5 5-10S15 2 12 2 7 6.5 7 12s2 10 5 10zM2 12h20',
};

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: CSSProperties;
  strokeWidth?: number;
}

export function Icon({ name, size = 24, color = 'currentColor', style, strokeWidth = 2 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export type { IconName };
