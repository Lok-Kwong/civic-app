import React, { useState } from 'react';
import { View } from 'react-native';
import { useTheme, FONTS } from '../theme';
import { GeorgiaCountyMap, lookupCounty } from '../components/GeorgiaCountyMap';
import { TopBar } from '../components/TopBar';
import { Serif, Mono, Sans, Btn } from '../components/primitives';

type Props = {
  onBack: () => void;
  onConfirm: (countyId: string) => void;
  initialSelected: string | null;
};

export function MapScreen({ onBack, onConfirm, initialSelected }: Props) {
  const { c, theme } = useTheme();
  const [selected, setSelected] = useState<string | null>(initialSelected);
  const county = selected ? lookupCounty(selected) : null;

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <TopBar onBack={onBack} eyebrow="step 01 / 02" title="Find your county" />

      <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
        <Serif style={{ fontSize: 30, lineHeight: 30, color: c.ink }}>
          Tap where you <Serif italic style={{ fontSize: 30, color: c.accent }}>live</Serif>.
        </Serif>
        <Sans style={{ fontSize: 13.5, color: c.ink2, marginTop: 6 }}>
          We'll pull your federal, state, and city reps from there.
        </Sans>
      </View>

      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12, paddingVertical: 8 }}>
        <GeorgiaCountyMap selected={selected} onSelect={setSelected} height={460} />
      </View>

      <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 28 }}>
        {county ? (
          <View style={[{
            backgroundColor: c.card, borderRadius: 24, padding: 16,
            flexDirection: 'row', alignItems: 'center', gap: 14,
          }, c.shadow]}>
            <View style={{
              width: 44, height: 44, borderRadius: 12, backgroundColor: c.accent,
              alignItems: 'center', justifyContent: 'center',
            }}>
              <Mono style={{
                color: theme === 'neon' ? '#0a0a0a' : '#fff',
                fontSize: 11, fontFamily: FONTS.monoBold,
              }}>D{county.district}</Mono>
            </View>
            <View style={{ flex: 1 }}>
              <Serif style={{ fontSize: 22, color: c.ink }}>{county.name} County</Serif>
              <Mono style={{ fontSize: 11, color: c.ink3, marginTop: 4 }}>
                {county.seat.toUpperCase()} · GA-{county.district}
              </Mono>
            </View>
            <Btn label="That's me" onPress={() => onConfirm(county.id)}
              height={44} style={{ paddingHorizontal: 16 }} textStyle={{ fontSize: 14 }} />
          </View>
        ) : (
          <View style={{
            paddingVertical: 14, paddingHorizontal: 18, borderRadius: 14,
            backgroundColor: c.chip,
          }}>
            <Sans style={{ color: c.ink2, fontSize: 13.5, textAlign: 'center' }}>
              Pick a county above — that's your home turf.
            </Sans>
          </View>
        )}
      </View>
    </View>
  );
}
