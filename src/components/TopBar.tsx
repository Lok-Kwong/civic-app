import React from 'react';
import { View, Pressable } from 'react-native';
import { useTheme, FONTS } from '../theme';
import { ChevronLeft } from './icons';
import { Eyebrow, Sans } from './primitives';

type Props = {
  onBack?: () => void;
  title?: string;
  eyebrow?: string;
  trailing?: React.ReactNode;
};

export function TopBar({ onBack, title, eyebrow, trailing }: Props) {
  const { c } = useTheme();
  return (
    <View style={{
      paddingTop: 52, paddingHorizontal: 20, paddingBottom: 12,
      flexDirection: 'row', alignItems: 'flex-start',
      justifyContent: 'space-between', gap: 12,
    }}>
      {onBack ? (
        <Pressable
          onPress={onBack}
          accessibilityLabel="Back"
          style={({ pressed }) => ({
            width: 36, height: 36, marginLeft: -8,
            alignItems: 'center', justifyContent: 'center',
            opacity: pressed ? 0.6 : 1,
          })}
        >
          <ChevronLeft size={22} color={c.ink} />
        </Pressable>
      ) : <View style={{ width: 28 }} />}
      <View style={{ flex: 1, alignItems: 'center', paddingTop: 6 }}>
        {eyebrow ? <Eyebrow style={{ marginBottom: 2 }}>{eyebrow}</Eyebrow> : null}
        {title ? (
          <Sans weight="semibold" style={{ fontSize: 15, color: c.ink }}>{title}</Sans>
        ) : null}
      </View>
      <View style={{ width: 28, alignItems: 'flex-end' }}>{trailing}</View>
    </View>
  );
}
