import React from 'react';
import Svg, { Path, Rect, Circle } from 'react-native-svg';

type IconProps = { size?: number; color?: string };

export const ChevronLeft = ({ size = 22, color = '#000' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <Path d="M14 4l-7 7 7 7" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const ChevronRight = ({ size = 14, color = '#000' }: IconProps) => (
  <Svg width={(size * 8) / 14} height={size} viewBox="0 0 8 14" fill="none">
    <Path d="M1 1l6 6-6 6" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const ArrowRight = ({ size = 20, color = '#000' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M5 12h14M13 6l6 6-6 6" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const ArrowDown = ({ size = 14, color = '#000' }: IconProps) => (
  <Svg width={(size * 10) / 14} height={size} viewBox="0 0 10 14" fill="none">
    <Path d="M5 1v12M1 9l4 4 4-4" stroke={color} strokeWidth="1.4" fill="none" strokeLinecap="round" />
  </Svg>
);

export const BookmarkIcon = ({ size = 20, color = '#000', filled }: IconProps & { filled?: boolean }) => (
  <Svg width={(size * 18) / 20} height={size} viewBox="0 0 24 26" fill={filled ? color : 'none'}>
    <Path d="M6 2h12v22l-6-4-6 4V2z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
  </Svg>
);

export const FeedIcon = ({ size = 18, color = '#000' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="4" y="5" width="16" height="3.2" rx="1" stroke={color} strokeWidth="1.7" />
    <Rect x="4" y="11" width="16" height="3.2" rx="1" stroke={color} strokeWidth="1.7" />
    <Rect x="4" y="17" width="10" height="2" rx="1" fill={color} />
  </Svg>
);

export const MapIcon = ({ size = 18, color = '#000' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M3 7l6-2 6 2 6-2v12l-6 2-6-2-6 2V7z" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
    <Path d="M9 5v12M15 7v12" stroke={color} strokeWidth="1.7" />
  </Svg>
);

export const RepsIcon = ({ size = 18, color = '#000' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="8" r="3.5" stroke={color} strokeWidth="1.7" />
    <Path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
  </Svg>
);

export const MeIcon = ({ size = 18, color = '#000' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 4l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
  </Svg>
);
