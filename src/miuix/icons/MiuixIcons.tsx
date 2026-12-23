import React from 'react';

export interface MiuixIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  color?: string;
}

function createIcon(
  displayName: string,
  render: (props: MiuixIconProps) => React.ReactNode,
  defaultViewBox = '0 0 24 24',
): React.FC<MiuixIconProps> {
  const IconComp: React.FC<MiuixIconProps> = ({
    size = 24,
    color = 'currentColor',
    style,
    ...rest
  }) => (
    <svg
      width={size}
      height={size}
      viewBox={defaultViewBox}
      fill="none"
      color={color}
      style={{ flexShrink: 0, ...style }}
      aria-hidden="true"
      {...rest}
    >
      {render({ size, color, ...rest })}
    </svg>
  );
  IconComp.displayName = displayName;
  return IconComp;
}

export const HomeIcon = createIcon('HomeIcon', () => (
  <path
    fill="currentColor"
    d="M12 3 2.8 10.6c-.6.5-.3 1.4.5 1.4H5v7.1c0 1 .8 1.9 1.9 1.9h3.2v-5.5h3.8V21h3.2c1 0 1.9-.8 1.9-1.9V12h1.7c.8 0 1.1-.9.5-1.4L12 3z"
  />
));

export const ImageIcon = createIcon('ImageIcon', () => (
  <path
    fill="currentColor"
    d="M4 4.3A2.3 2.3 0 0 1 6.3 2h11.4A2.3 2.3 0 0 1 20 4.3v15.4a2.3 2.3 0 0 1-2.3 2.3H6.3A2.3 2.3 0 0 1 4 19.7V4.3zm2.2 13.9h11.6l-3.5-4.6-2.6 3.2-1.8-2.1-3.7 3.5zm2.1-7.1a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2z"
  />
));

export const PaletteIcon = createIcon('PaletteIcon', () => (
  <path
    fill="currentColor"
    d="M4 3h13a2 2 0 0 1 2 2v2h2v6h-2v2a2 2 0 0 1-2 2h-4v4H9v-4H7v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm0 2v6h13V5H4zm5 10v6h2v-6H9z"
  />
));

export const TextStyleIcon = createIcon('TextStyleIcon', () => (
  <path
    fill="currentColor"
    d="M3.5 3h6.2c.9 0 1.7.8 1.7 1.7v15.6c0 .9-.8 1.7-1.7 1.7H3.5c-.9 0-1.7-.8-1.7-1.7V4.7c0-.9.8-1.7 1.7-1.7zm10.8 0h6.2c.9 0 1.7.8 1.7 1.7v15.6c0 .9-.8 1.7-1.7 1.7h-6.2c-.9 0-1.7-.8-1.7-1.7V4.7c0-.9.8-1.7 1.7-1.7z"
  />
));

export const SettingsIcon = createIcon('SettingsIcon', () => (
  <path
    fill="currentColor"
    d="M12 2.1 21.1 7v10L12 22l-9.1-5V7L12 2.1zm0 4.1a5.8 5.8 0 1 0 0 11.6 5.8 5.8 0 0 0 0-11.6zm0 3.1a2.7 2.7 0 1 1 0 5.4 2.7 2.7 0 0 1 0-5.4z"
  />
));

export const TuneIcon = createIcon(
  'TuneIcon',
  () => (
    <g stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
      <path d="M3 8h9M18 8h3M3 16h3M12 16h9" />
      <circle cx="15" cy="8" r="2.8" fill="var(--miuix-surface, #f7f7f7)" />
      <circle cx="9" cy="16" r="2.8" fill="var(--miuix-surface, #f7f7f7)" />
    </g>
  ),
);

export const MoreIcon = createIcon('MoreIcon', () => (
  <g fill="currentColor">
    <circle cx="12" cy="5" r="1.8" />
    <circle cx="12" cy="12" r="1.8" />
    <circle cx="12" cy="19" r="1.8" />
  </g>
));

export const SearchIcon = createIcon('SearchIcon', () => (
  <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="10.8" cy="10.8" r="7" />
    <path d="m16 16 4.8 4.8" />
  </g>
));

export const CloseIcon = createIcon('CloseIcon', () => (
  <path
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    d="M6 6l12 12M18 6 6 18"
  />
));

export const ClearCircleIcon = createIcon('ClearCircleIcon', () => (
  <g>
    <circle cx="12" cy="12" r="9" fill="currentColor" opacity="0.22" />
    <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="m9 9 6 6m0-6-6 6" />
  </g>
));

export const ChevronRightIcon = createIcon('ChevronRightIcon', () => (
  <path
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    d="m9 6 6 6-6 6"
  />
));

export const ChevronLeftIcon = createIcon('ChevronLeftIcon', () => (
  <path
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    d="m15 6-6 6 6 6"
  />
));

export const ChevronUpDownIcon = createIcon('ChevronUpDownIcon', () => (
  <path
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    d="m8 9 4-4 4 4M8 15l4 4 4-4"
  />
));

export const CheckIcon = createIcon('CheckIcon', () => (
  <path
    stroke="currentColor"
    strokeWidth="2.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    d="m5 12.5 4.5 4.5L19 7.5"
  />
));

export const PlusIcon = createIcon('PlusIcon', () => (
  <path stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" d="M12 5v14M5 12h14" />
));

export const MinusIcon = createIcon('MinusIcon', () => (
  <path stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" d="M5 12h14" />
));

export const SunIcon = createIcon('SunIcon', () => (
  <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </g>
));

export const MoonIcon = createIcon('MoonIcon', () => (
  <path
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M20 14.2A8 8 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2z"
  />
));

export const HeartIcon = createIcon('HeartIcon', () => (
  <path
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M12 20.5S4 15.2 4 9.5A4.5 4.5 0 0 1 12 6.8a4.5 4.5 0 0 1 8 2.7c0 5.7-8 11-8 11z"
  />
));

export const StarIcon = createIcon('StarIcon', () => (
  <path
    stroke="currentColor"
    strokeWidth="2"
    strokeLinejoin="round"
    d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3z"
  />
));

export const BellIcon = createIcon('BellIcon', () => (
  <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9z" />
    <path d="M10 19a2 2 0 0 0 4 0" />
  </g>
));

export const LockIcon = createIcon('LockIcon', () => (
  <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="11" width="14" height="10" rx="2.5" />
    <path d="M8 11V7.5a4 4 0 1 1 8 0V11" />
  </g>
));

export const ShareIcon = createIcon('ShareIcon', () => (
  <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5.5" r="2.5" />
    <circle cx="6" cy="12" r="2.5" />
    <circle cx="18" cy="18.5" r="2.5" />
    <path d="m8.3 10.8 7.4-4.1M8.3 13.2l7.4 4.1" />
  </g>
));

export const TrashIcon = createIcon('TrashIcon', () => (
  <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 7h16M9 4h6M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13" />
    <path d="M10 11v6M14 11v6" />
  </g>
));

export const EditIcon = createIcon('EditIcon', () => (
  <path
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M15.5 4.5 19.5 8.5 8 20H4v-4L15.5 4.5z"
  />
));

export const InfoIcon = createIcon('InfoIcon', () => (
  <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5" />
    <circle cx="12" cy="8" r="1" fill="currentColor" stroke="none" />
  </g>
));

export const RefreshIcon = createIcon('RefreshIcon', () => (
  <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 12a8 8 0 1 1-2.3-5.6L20 8.5" />
    <path d="M20 4v4.5h-4.5" />
  </g>
));

export const CopyIcon = createIcon('CopyIcon', () => (
  <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="11" height="11" rx="2.5" />
    <path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9" />
  </g>
));

export const FolderIcon = createIcon('FolderIcon', () => (
  <path
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18V7.5z"
  />
));

export const WifiIcon = createIcon('WifiIcon', () => (
  <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M3 9a13 13 0 0 1 18 0M6.5 12.5a8.5 8.5 0 0 1 11 0M10 16a4 4 0 0 1 4 0" />
    <circle cx="12" cy="19" r="1.2" fill="currentColor" stroke="none" />
  </g>
));

export const BluetoothIcon = createIcon('BluetoothIcon', () => (
  <path
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    d="m7 7 10 10-5 4V3l5 4L7 17"
  />
));

export const VolumeIcon = createIcon('VolumeIcon', () => (
  <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 9.5h4l5-4v13l-5-4H4v-5z" />
    <path d="M16.5 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11" />
  </g>
));

export const CameraIcon = createIcon('CameraIcon', () => (
  <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h2l1.5-2h4l1.5 2h2A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-9z" />
    <circle cx="12" cy="13" r="3.2" />
  </g>
));

export const SparklesIcon = createIcon('SparklesIcon', () => (
  <path
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"
  />
));

export const PhoneIcon = createIcon('PhoneIcon', () => (
  <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
    <path d="M10.5 18.5h3" />
  </g>
));

export const DesktopIcon = createIcon('DesktopIcon', () => (
  <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="12.5" rx="2" />
    <path d="M8.5 20h7M12 16.5V20" />
  </g>
));

export const MiuixIcons = {
  Home: HomeIcon,
  Image: ImageIcon,
  Palette: PaletteIcon,
  TextStyle: TextStyleIcon,
  Settings: SettingsIcon,
  Tune: TuneIcon,
  More: MoreIcon,
  Search: SearchIcon,
  Close: CloseIcon,
  ClearCircle: ClearCircleIcon,
  ChevronRight: ChevronRightIcon,
  ChevronLeft: ChevronLeftIcon,
  ChevronUpDown: ChevronUpDownIcon,
  Check: CheckIcon,
  Plus: PlusIcon,
  Minus: MinusIcon,
  Sun: SunIcon,
  Moon: MoonIcon,
  Heart: HeartIcon,
  Star: StarIcon,
  Bell: BellIcon,
  Lock: LockIcon,
  Share: ShareIcon,
  Trash: TrashIcon,
  Edit: EditIcon,
  Info: InfoIcon,
  Refresh: RefreshIcon,
  Copy: CopyIcon,
  Folder: FolderIcon,
  Wifi: WifiIcon,
  Bluetooth: BluetoothIcon,
  Volume: VolumeIcon,
  Camera: CameraIcon,
  Sparkles: SparklesIcon,
  Phone: PhoneIcon,
  Desktop: DesktopIcon,
};

export type MiuixIconName = keyof typeof MiuixIcons;
