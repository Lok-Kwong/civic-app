import React from 'react';
import { Text, View, StyleSheet, ViewStyle, TextStyle, StyleProp, Pressable, PressableProps } from 'react-native';
import { useTheme, FONTS } from '../theme';

// ── Typography helpers ───────────────────────────────────────────
export function Serif({ children, style, italic }: { children: React.ReactNode; style?: StyleProp<TextStyle>; italic?: boolean }) {
  return (
    <Text style={[{ fontFamily: italic ? FONTS.serifI : FONTS.serif, letterSpacing: -0.2 }, style]}>
      {children}
    </Text>
  );
}

export function Mono({ children, style }: { children: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[{ fontFamily: FONTS.mono }, style]}>{children}</Text>;
}

export function Sans({ children, style, weight }: { children: React.ReactNode; style?: StyleProp<TextStyle>; weight?: 'regular' | 'medium' | 'semibold' | 'bold' }) {
  const fontFamily =
    weight === 'bold' ? FONTS.sansHeavy :
    weight === 'semibold' ? FONTS.sansBold :
    weight === 'medium' ? FONTS.sansMed :
    FONTS.sans;
  return <Text style={[{ fontFamily }, style]}>{children}</Text>;
}

export function Eyebrow({ children, style }: { children: React.ReactNode; style?: StyleProp<TextStyle> }) {
  const { c } = useTheme();
  return (
    <Text style={[{
      fontFamily: FONTS.monoMed, fontSize: 11,
      letterSpacing: 1, textTransform: 'uppercase' as const, color: c.ink3,
    }, style]}>
      {children}
    </Text>
  );
}

// ── Chips ────────────────────────────────────────────────────────
export function Chip({ label, variant = 'default', style, textStyle }: {
  label: string; variant?: 'default' | 'solid' | 'accent';
  style?: StyleProp<ViewStyle>; textStyle?: StyleProp<TextStyle>;
}) {
  const { c, theme } = useTheme();
  const bg =
    variant === 'solid' ? c.ink :
    variant === 'accent' ? c.accent :
    c.chip;
  const fg =
    variant === 'solid' ? c.bg :
    variant === 'accent' ? (theme === 'neon' ? '#0a0a0a' : '#fff') :
    c.ink2;
  return (
    <View style={[{
      height: 22, paddingHorizontal: 9, borderRadius: 999, backgroundColor: bg,
      alignItems: 'center', justifyContent: 'center',
    }, style]}>
      <Text style={[{
        fontFamily: FONTS.monoMed, fontSize: 10.5, color: fg, letterSpacing: 0.2,
      }, textStyle]}>{label}</Text>
    </View>
  );
}

// ── Buttons ──────────────────────────────────────────────────────
type BtnProps = {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'accent' | 'ghost';
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  height?: number;
  rightIcon?: React.ReactNode;
  leftIcon?: React.ReactNode;
};

export function Btn({ label, onPress, variant = 'primary', disabled, style, textStyle, height = 52, rightIcon, leftIcon }: BtnProps) {
  const { c, theme } = useTheme();
  const bg =
    variant === 'accent' ? c.accent :
    variant === 'ghost' ? 'transparent' :
    c.ink;
  const fg =
    variant === 'accent' ? (theme === 'neon' ? '#0a0a0a' : '#fff') :
    variant === 'ghost' ? c.ink :
    c.bg;
  const border = variant === 'ghost' ? { borderWidth: 1, borderColor: c.line } : null;
  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      style={({ pressed }) => [
        {
          height, paddingHorizontal: 22, borderRadius: 14,
          backgroundColor: bg, alignItems: 'center', justifyContent: 'center',
          flexDirection: 'row', gap: 8,
          opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
          transform: [{ scale: pressed ? 0.97 : 1 }],
        },
        border,
        style,
      ]}
    >
      {leftIcon}
      <Text style={[{ fontFamily: FONTS.sansBold, fontSize: 16, color: fg, letterSpacing: -0.2 }, textStyle]}>
        {label}
      </Text>
      {rightIcon}
    </Pressable>
  );
}

// ── Card surface ─────────────────────────────────────────────────
export function Card({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  const { c } = useTheme();
  return (
    <View style={[{ backgroundColor: c.card, borderRadius: 24, padding: 20 }, c.shadow, style]}>
      {children}
    </View>
  );
}

// ── Stage dots (1..5) ────────────────────────────────────────────
export function StageDots({ stage }: { stage: number }) {
  const { c } = useTheme();
  return (
    <View style={{ flexDirection: 'row', gap: 3 }}>
      {[1, 2, 3, 4, 5].map(i => (
        <View key={i} style={{
          width: 16, height: 6, borderRadius: 3,
          backgroundColor: i <= stage ? c.accent : c.line,
        }} />
      ))}
    </View>
  );
}

// ── Simple touchable Pressable wrapper with active opacity ──────
export function Touchable({ children, style, onPress, ...rest }: PressableProps & { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }, style as ViewStyle]}
      {...rest}
    >
      {children}
    </Pressable>
  );
}
