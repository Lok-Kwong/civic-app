import React, { useRef, useState, useEffect } from 'react';
import { View, Text, FlatList, Dimensions, Pressable, Animated, Easing } from 'react-native';
import { useTheme, FONTS, ThemeId } from '../theme';
import { Bill, LEVEL_INFO } from '../data';
import { Serif, Eyebrow, Mono, Sans, Chip, StageDots } from '../components/primitives';
import { TabBar, TabId } from '../components/TabBar';
import { ArrowRight, ArrowDown } from '../components/icons';

type Props = {
  bills: Bill[];
  onOpenBill: (id: string) => void;
  onTab: (t: TabId) => void;
  activeTab: TabId;
  onChangeMode: () => void;
  onChangeTheme: () => void;
  theme: ThemeId;
  modeLabel: string;
};

export function FeedScreen(props: Props) {
  return <ScrollFeed {...props} />;
}

function FeedHeader({ onChangeMode, onChangeTheme, modeLabel }: {
  onChangeMode: () => void; onChangeTheme: () => void; modeLabel: string;
}) {
  const { c } = useTheme();
  return (
    <View style={{
      position: 'absolute', top: 56, left: 0, right: 0, zIndex: 25,
      paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <View style={[{
        flexDirection: 'row', alignItems: 'center', gap: 8,
        backgroundColor: c.card, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999,
        borderWidth: 0.5, borderColor: c.line,
      }, c.shadow]}>
        <Serif style={{ fontSize: 19, color: c.ink }}>civic</Serif>
        <View style={{ width: 4, height: 4, borderRadius: 999, backgroundColor: c.accent }} />
        <Mono style={{ fontSize: 10, color: c.ink3 }}>ATL · 30303</Mono>
      </View>
      <View style={{ flexDirection: 'row', gap: 6 }}>
        <ChipBtn onPress={onChangeMode} label={modeLabel} />
        <ChipBtn onPress={onChangeTheme} label="◐" />
      </View>
    </View>
  );
}

function ChipBtn({ label, onPress }: { label: string; onPress: () => void }) {
  const { c } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [{
        height: 36, paddingHorizontal: 12, borderRadius: 999,
        backgroundColor: c.card, borderWidth: 0.5, borderColor: c.line,
        alignItems: 'center', justifyContent: 'center',
        opacity: pressed ? 0.7 : 1,
      }, c.shadow]}
    >
      <Mono style={{ fontSize: 11, color: c.ink2, letterSpacing: 0.4 }}>{label}</Mono>
    </Pressable>
  );
}

const { height: SCREEN_H } = Dimensions.get('window');
// device frame is 874 tall in the prototype; the slide is calc(874 - 180)
const SLIDE_HEIGHT = Math.max(560, SCREEN_H - 180);

function ScrollFeed({ bills, onOpenBill, activeTab, onTab, onChangeMode, onChangeTheme, modeLabel }: Props) {
  const { c } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <FeedHeader onChangeMode={onChangeMode} onChangeTheme={onChangeTheme} modeLabel={modeLabel} />

      <FlatList
        data={bills}
        keyExtractor={(b) => b.id}
        showsVerticalScrollIndicator={false}
        snapToInterval={SLIDE_HEIGHT}
        snapToAlignment="start"
        decelerationRate="fast"
        contentContainerStyle={{ paddingTop: 100, paddingBottom: 80 }}
        renderItem={({ item, index }) => (
          <View style={{ height: SLIDE_HEIGHT, paddingHorizontal: 16, paddingVertical: 8 }}>
            <FeedBillCard bill={item} onOpen={() => onOpenBill(item.id)} index={index} />
          </View>
        )}
      />

      <TabBar active={activeTab} onTab={onTab} />
    </View>
  );
}

function FeedBillCard({ bill, onOpen, index }: { bill: Bill; onOpen: () => void; index: number }) {
  const { c, theme } = useTheme();
  const [voted, setVoted] = useState<'up' | 'down' | null>(null);
  const [counts, setCounts] = useState({ up: bill.upvotes, down: bill.downvotes });
  const [reactBurst, setReactBurst] = useState<{ dir: 'up' | 'down'; key: number } | null>(null);

  const total = counts.up + counts.down;
  const upPct = Math.round((counts.up / total) * 100);
  const level = LEVEL_INFO[bill.level];

  const burstAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (reactBurst) {
      burstAnim.setValue(0);
      Animated.timing(burstAnim, {
        toValue: 1, duration: 1000,
        easing: Easing.out(Easing.cubic), useNativeDriver: true,
      }).start();
      const t = setTimeout(() => setReactBurst(null), 1000);
      return () => clearTimeout(t);
    }
  }, [reactBurst, burstAnim]);

  const vote = (dir: 'up' | 'down') => {
    if (voted === dir) {
      setVoted(null);
      setCounts(c => ({ ...c, [dir]: c[dir] - 1 }));
      return;
    }
    const prev = voted;
    setVoted(dir);
    setCounts(c => {
      const next: typeof c = { ...c, [dir]: c[dir] + 1 };
      const other = dir === 'up' ? 'down' : 'up';
      if (prev === other) next[other] = c[other] - 1;
      return next;
    });
    setReactBurst({ dir, key: Date.now() });
  };

  const voteStatus =
    voted === 'up' ? 'you voted YES' :
    voted === 'down' ? 'you voted NO' :
    `${upPct}% in favor`;

  const voteColor = voted === 'up' ? c.good : voted === 'down' ? c.bad : c.ink3;

  return (
    <View style={[{
      flex: 1, backgroundColor: c.card, borderRadius: 24, padding: 22,
      overflow: 'hidden',
    }, c.shadow]}>
      {/* Top meta row */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Chip variant="solid" label={`${level.emoji}  ${level.label}`} />
          {bill.yourDistrict ? <Chip variant="accent" label="YOUR DISTRICT" /> : null}
        </View>
        <Mono style={{ fontSize: 10, color: c.ink3, letterSpacing: 0.5 }}>{bill.id}</Mono>
      </View>

      {/* Title */}
      <Serif style={{ fontSize: 34, lineHeight: 35, color: c.ink }}>
        {bill.title}
      </Serif>

      {/* TLDR card */}
      <View style={{
        marginTop: 18, padding: 16, borderRadius: 16, backgroundColor: c.bg2,
      }}>
        <Eyebrow style={{ marginBottom: 8, color: c.ink2 }}>tl;dr · ai summary</Eyebrow>
        <Sans weight="medium" style={{ fontSize: 17, lineHeight: 23, color: c.ink }}>
          {bill.tldr}
        </Sans>
      </View>

      {/* Sponsor + stage */}
      <View style={{ marginTop: 16, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <View style={{ flex: 1 }}>
          <Mono style={{ fontSize: 11, color: c.ink2 }}>{bill.sponsor}</Mono>
          <Mono style={{ fontSize: 11, color: c.ink3, marginTop: 2 }}>
            {bill.chamber} · {bill.status}
          </Mono>
        </View>
        <StageDots stage={bill.stage} />
      </View>

      {/* Vote bar */}
      <View style={{ marginTop: 'auto', paddingTop: 24 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
          <Eyebrow>community vote · {total.toLocaleString()}</Eyebrow>
          <Eyebrow style={{ color: voteColor }}>{voteStatus}</Eyebrow>
        </View>

        <View style={{ flexDirection: 'row', height: 10, borderRadius: 999, overflow: 'hidden', backgroundColor: c.bg2 }}>
          <View style={{ width: `${upPct}%`, backgroundColor: c.good }} />
          <View style={{ flex: 1, backgroundColor: c.bad, opacity: 0.85 }} />
        </View>

        <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
          <VoteBtn dir="down" active={voted === 'down'} onPress={() => vote('down')} />
          <Pressable
            onPress={onOpen}
            style={({ pressed }) => ({
              height: 56, width: 56, borderRadius: 18,
              backgroundColor: c.ink, alignItems: 'center', justifyContent: 'center',
              opacity: pressed ? 0.85 : 1,
            })}
          >
            <ArrowRight size={20} color={c.bg} />
          </Pressable>
          <VoteBtn dir="up" active={voted === 'up'} onPress={() => vote('up')} />
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 12, gap: 16 }}>
          <Mono style={{ fontSize: 10.5, color: c.ink3 }}>{bill.amendments} amendments</Mono>
          <Mono style={{ fontSize: 10.5, color: c.ink3 }}>·</Mono>
          <Mono style={{ fontSize: 10.5, color: c.ink3 }}>vote: {bill.vote}</Mono>
        </View>
      </View>

      {/* Reaction burst */}
      {reactBurst ? (
        <Animated.Text
          pointerEvents="none"
          style={{
            position: 'absolute', left: '50%', bottom: '40%', fontSize: 48,
            transform: [
              { translateX: -24 },
              {
                translateY: burstAnim.interpolate({
                  inputRange: [0, 0.2, 1],
                  outputRange: [0, -20, -100],
                }),
              },
              {
                scale: burstAnim.interpolate({
                  inputRange: [0, 0.2, 1],
                  outputRange: [0.5, 1.2, 1],
                }),
              },
            ],
            opacity: burstAnim.interpolate({
              inputRange: [0, 0.2, 1],
              outputRange: [0, 1, 0],
            }),
          }}
        >
          {reactBurst.dir === 'up' ? '👍' : '👎'}
        </Animated.Text>
      ) : null}

      {/* Scroll hint on first card */}
      {index === 0 ? (
        <View style={{
          position: 'absolute', right: 16, top: 16,
          alignItems: 'center', gap: 3,
        }}>
          <Mono style={{ fontSize: 9, color: c.ink3, letterSpacing: 1 }}>SWIPE</Mono>
          <ArrowDown size={14} color={c.ink3} />
        </View>
      ) : null}
    </View>
  );
}

function VoteBtn({ dir, active, onPress }: { dir: 'up' | 'down'; active: boolean; onPress: () => void }) {
  const { c } = useTheme();
  const label = dir === 'up' ? 'Yeah' : 'Nah';
  const emoji = dir === 'up' ? '👍' : '👎';
  const bg = active ? (dir === 'up' ? c.good : c.bad) : c.bg2;
  const fg = active ? '#fff' : c.ink;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1, height: 56, borderRadius: 18,
        backgroundColor: bg, alignItems: 'center', justifyContent: 'center',
        flexDirection: 'row', gap: 6,
        opacity: pressed ? 0.85 : 1,
      })}
    >
      <Text style={{ fontSize: 18 }}>{emoji}</Text>
      <Text style={{ fontFamily: FONTS.sansBold, fontSize: 15, color: fg }}>{label}</Text>
    </Pressable>
  );
}
