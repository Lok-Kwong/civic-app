import React from 'react';
import { View, ScrollView } from 'react-native';
import { useTheme, FONTS } from '../theme';
import { GA_COUNTIES, REPS_BY_DISTRICT, Rep } from '../data';
import { lookupCounty } from '../components/GeorgiaCountyMap';
import { TopBar } from '../components/TopBar';
import { Serif, Eyebrow, Mono, Sans, Btn } from '../components/primitives';
import { ChevronRight } from '../components/icons';

type Props = {
  onBack: () => void;
  onNext: () => void;
  countyId: string;
};

export function RepsScreen({ onBack, onNext, countyId }: Props) {
  const { c } = useTheme();
  const county = lookupCounty(countyId) || GA_COUNTIES[0];
  const reps = REPS_BY_DISTRICT[county.district as number] || REPS_BY_DISTRICT.default;

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <TopBar onBack={onBack} eyebrow="step 02 / 02" title="Meet your reps" />

      <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 }}>
        <Serif style={{ fontSize: 30, lineHeight: 32, color: c.ink }}>
          You're in <Serif italic style={{ fontSize: 30, color: c.accent }}>{county.name}</Serif>.{'\n'}
          These 5 vote for you.
        </Serif>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 16 }}>
        <View style={{ gap: 10 }}>
          {reps.map((rep, i) => <RepRow key={i} rep={rep} />)}
        </View>

        <View style={{
          marginTop: 22, padding: 16, borderRadius: 16,
          backgroundColor: c.chip, flexDirection: 'row', alignItems: 'center', gap: 12,
        }}>
          <View style={{
            width: 32, height: 32, borderRadius: 8, backgroundColor: c.ink,
            alignItems: 'center', justifyContent: 'center',
          }}>
            <Mono style={{ color: c.bg, fontSize: 14 }}>✦</Mono>
          </View>
          <View style={{ flex: 1 }}>
            <Sans weight="semibold" style={{ color: c.ink, fontSize: 13 }}>3 bills need your read.</Sans>
            <Sans style={{ color: c.ink2, fontSize: 13.5, marginTop: 2 }}>
              Local, state, federal — sorted by what hits closest to home.
            </Sans>
          </View>
        </View>
      </ScrollView>

      <View style={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 28 }}>
        <Btn label="Show me the bills →" variant="accent" onPress={onNext} style={{ width: '100%' }} />
      </View>
    </View>
  );
}

function RepRow({ rep }: { rep: Rep }) {
  const { c } = useTheme();
  const partyChip = rep.party === 'D' ? '#1f3d6e' : rep.party === 'R' ? '#c8392b' : '#5a5a5a';
  return (
    <View style={[{
      backgroundColor: c.card, borderRadius: 18, padding: 14,
      flexDirection: 'row', alignItems: 'center', gap: 14,
    }, c.shadow]}>
      <View style={{
        width: 52, height: 52, borderRadius: 14,
        backgroundColor: rep.img,
      }}>
        <View style={{
          position: 'absolute', bottom: -4, right: -4,
          width: 20, height: 20, borderRadius: 6,
          backgroundColor: partyChip,
          alignItems: 'center', justifyContent: 'center',
          borderWidth: 2, borderColor: c.card,
        }}>
          <Mono style={{ color: '#fff', fontSize: 10, fontFamily: FONTS.monoBold }}>{rep.party}</Mono>
        </View>
      </View>
      <View style={{ flex: 1 }}>
        <Eyebrow style={{ marginBottom: 2 }}>{rep.role}</Eyebrow>
        <Serif style={{ fontSize: 20, lineHeight: 22, color: c.ink }}>{rep.name}</Serif>
        <Sans style={{ fontSize: 12, color: c.ink3, marginTop: 2 }}>{rep.tenure}</Sans>
      </View>
      <ChevronRight color={c.ink3} />
    </View>
  );
}
