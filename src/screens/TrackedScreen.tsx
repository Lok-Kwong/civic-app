import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useTheme, FONTS } from '../theme';
import { Bill } from '../data';
import { Serif, Eyebrow, Mono, Sans } from '../components/primitives';
import { TabBar, TabId } from '../components/TabBar';

type Props = {
  onOpenBill: (id: string) => void;
  onTab: (t: TabId) => void;
  activeTab: TabId;
  bills: Bill[];
};

export function TrackedScreen({ onOpenBill, onTab, activeTab, bills }: Props) {
  const { c } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <View style={{ paddingHorizontal: 20, paddingTop: 52, paddingBottom: 12 }}>
        <Eyebrow style={{ marginTop: 6 }}>your civic year</Eyebrow>
        <Serif style={{ fontSize: 36, lineHeight: 36, color: c.ink, marginTop: 4 }}>
          You've been <Serif italic style={{ fontSize: 36, color: c.accent }}>active.</Serif>
        </Serif>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 4, paddingBottom: 100 }}>
        <View style={{
          flexDirection: 'row', flexWrap: 'wrap', marginTop: 8,
          marginHorizontal: -5,
        }}>
          {[
            { label: 'bills read', value: '34', emphasis: false },
            { label: 'votes cast', value: '29', emphasis: false },
            { label: 'amendments', value: '3', emphasis: true },
            { label: 'streak', value: '11d', emphasis: false },
          ].map((s) => (
            <View key={s.label} style={{ width: '50%', paddingHorizontal: 5, marginBottom: 10 }}>
              <StatTile label={s.label} value={s.value} emphasis={s.emphasis} />
            </View>
          ))}
        </View>

        <Eyebrow style={{ marginTop: 22, marginBottom: 8 }}>tracked · 2 votes soon</Eyebrow>
        <View style={{ gap: 10 }}>
          {bills.slice(0, 3).map(b => (
            <Pressable
              key={b.id}
              onPress={() => onOpenBill(b.id)}
              style={({ pressed }) => [{
                padding: 14, borderRadius: 16, backgroundColor: c.card,
                flexDirection: 'row', alignItems: 'center', gap: 12,
                opacity: pressed ? 0.85 : 1,
              }, c.shadow]}
            >
              <View style={{
                width: 38, height: 38, borderRadius: 10, backgroundColor: c.bg2,
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Mono style={{
                  fontSize: 9.5, fontFamily: FONTS.monoBold, color: c.ink2,
                  textAlign: 'center', lineHeight: 11,
                }}>
                  {b.id.replace(/[^A-Z]/g, '').slice(0, 3)}{'\n'}{b.id.match(/\d+/)?.[0]?.slice(-3) || ''}
                </Mono>
              </View>
              <View style={{ flex: 1 }}>
                <Sans weight="semibold" style={{ fontSize: 14.5, color: c.ink, lineHeight: 18 }}>
                  {b.title}
                </Sans>
                <Mono style={{ fontSize: 10, color: c.ink3, marginTop: 4 }}>
                  vote {b.vote.toUpperCase()} · {b.status.toUpperCase()}
                </Mono>
              </View>
              <View style={{ width: 8, height: 8, borderRadius: 999, backgroundColor: c.accent }} />
            </Pressable>
          ))}
        </View>

        <Eyebrow style={{ marginTop: 22, marginBottom: 8 }}>notifications</Eyebrow>
        <View style={[{
          padding: 14, borderRadius: 16, backgroundColor: c.card,
        }, c.shadow]}>
          <NotifRow icon="🛎" title="HB217 hits the floor Tuesday" when="in 3 days" />
          <View style={{ height: 0.5, backgroundColor: c.line, marginVertical: 10 }} />
          <NotifRow icon="✦" title="Your amendment on SB44 got 142 upvotes" when="2h ago" />
          <View style={{ height: 0.5, backgroundColor: c.line, marginVertical: 10 }} />
          <NotifRow icon="📣" title="Rep. Ramanathan voted YES on your tracked bill" when="yesterday" />
        </View>
      </ScrollView>

      <TabBar active={activeTab} onTab={onTab} />
    </View>
  );
}

function StatTile({ label, value, emphasis }: { label: string; value: string; emphasis?: boolean }) {
  const { c, theme } = useTheme();
  const bg = emphasis ? c.accent : c.card;
  const fg = emphasis ? (theme === 'neon' ? '#0a0a0a' : '#fff') : c.ink;
  return (
    <View style={[{ padding: 14, borderRadius: 14, backgroundColor: bg }, c.shadow]}>
      <Serif style={{ fontSize: 38, lineHeight: 38, color: fg }}>{value}</Serif>
      <Mono style={{
        fontSize: 10, marginTop: 6, letterSpacing: 0.8,
        textTransform: 'uppercase' as const,
        color: fg, opacity: emphasis ? 0.85 : 0.55,
      }}>{label}</Mono>
    </View>
  );
}

function NotifRow({ icon, title, when }: { icon: string; title: string; when: string }) {
  const { c } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <View style={{
        width: 34, height: 34, borderRadius: 10, backgroundColor: c.bg2,
        alignItems: 'center', justifyContent: 'center',
      }}>
        <Text style={{ fontSize: 16 }}>{icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Sans style={{ fontSize: 13.5, color: c.ink, lineHeight: 18 }}>{title}</Sans>
        <Mono style={{ fontSize: 10, color: c.ink3, marginTop: 2 }}>{when.toUpperCase()}</Mono>
      </View>
    </View>
  );
}
