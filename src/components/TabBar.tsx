import React from 'react';
import { View, Pressable, Text } from 'react-native';
import { useTheme, FONTS } from '../theme';
import { FeedIcon, MapIcon, RepsIcon, MeIcon } from './icons';

export type TabId = 'feed' | 'map' | 'reps' | 'me';

export function TabBar({ active, onTab }: { active: TabId; onTab: (t: TabId) => void }) {
  const { c } = useTheme();
  const tabs: { id: TabId; label: string; Icon: React.ComponentType<{ size?: number; color?: string }> }[] = [
    { id: 'feed', label: 'Feed', Icon: FeedIcon },
    { id: 'map', label: 'Map', Icon: MapIcon },
    { id: 'reps', label: 'Reps', Icon: RepsIcon },
    { id: 'me', label: 'Tracked', Icon: MeIcon },
  ];
  return (
    <View style={[{
      position: 'absolute', left: 12, right: 12, bottom: 14, zIndex: 30,
      backgroundColor: c.card, borderRadius: 22, padding: 6,
      flexDirection: 'row', borderWidth: 0.5, borderColor: c.line,
    }, c.shadow]}>
      {tabs.map(({ id, label, Icon }) => {
        const isActive = active === id;
        const fg = isActive ? c.bg : c.ink2;
        return (
          <Pressable
            key={id}
            onPress={() => onTab(id)}
            style={({ pressed }) => ({
              flex: 1, height: 42, borderRadius: 16,
              backgroundColor: isActive ? c.ink : 'transparent',
              alignItems: 'center', justifyContent: 'center', gap: 1,
              opacity: pressed ? 0.85 : 1,
            })}
          >
            <Icon size={18} color={fg} />
            <Text style={{
              fontFamily: FONTS.sansBold, fontSize: 10.5, color: fg,
              letterSpacing: 0.2,
            }}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
