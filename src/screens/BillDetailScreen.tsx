import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Pressable, Modal, TextInput, Animated } from 'react-native';
import { useTheme, FONTS } from '../theme';
import { Bill, LEVEL_INFO, AMENDMENTS, Amendment } from '../data';
import { TopBar } from '../components/TopBar';
import { Serif, Eyebrow, Mono, Sans, Chip, Btn } from '../components/primitives';
import { BookmarkIcon } from '../components/icons';

type Props = {
  bill: Bill;
  onBack: () => void;
};

export function BillDetailScreen({ bill, onBack }: Props) {
  const { c, theme } = useTheme();
  const [tracked, setTracked] = useState(false);
  const [voted, setVoted] = useState<'up' | 'down' | null>(null);
  const [tab, setTab] = useState<'summary' | 'amendments' | 'timeline'>('summary');
  const [showAmend, setShowAmend] = useState(false);

  const level = LEVEL_INFO[bill.level];
  const amendments: Amendment[] = AMENDMENTS[bill.id] || [
    { author: 'lex_t', upvotes: 142, text: "Add a sunset clause — review after 3 years instead of permanent." },
    { author: 'rae.j', upvotes: 88, text: "Carve-out for small employers (<10 staff) to reduce burden." },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <TopBar
        onBack={onBack}
        eyebrow={bill.id}
        title={level.label}
        trailing={
          <Pressable
            onPress={() => setTracked(t => !t)}
            style={{
              width: 36, height: 36, borderRadius: 12,
              backgroundColor: tracked ? c.accent : 'transparent',
              alignItems: 'center', justifyContent: 'center',
            }}
          >
            <BookmarkIcon
              size={20}
              color={tracked ? (theme === 'neon' ? '#0a0a0a' : '#fff') : c.ink2}
              filled={tracked}
            />
          </Pressable>
        }
      />

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }}>
        {/* Title block */}
        <Serif style={{ fontSize: 38, lineHeight: 39, color: c.ink, marginTop: 4 }}>
          {bill.title}
        </Serif>

        <Sans style={{ marginTop: 10, fontSize: 13.5, color: c.ink2, lineHeight: 19 }}>
          {bill.sponsor} · {bill.chamber}
        </Sans>

        {/* Status timeline */}
        <View style={[{
          marginTop: 18, padding: 16, borderRadius: 16, backgroundColor: c.card,
        }, c.shadow]}>
          <Eyebrow style={{ marginBottom: 10 }}>where it's at</Eyebrow>
          <Timeline stage={bill.stage} />
          <View style={{ marginTop: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View>
              <Sans weight="semibold" style={{ fontSize: 13.5, color: c.ink }}>{bill.status}</Sans>
              <Mono style={{ fontSize: 10.5, color: c.ink3, marginTop: 2 }}>
                introduced {bill.introduced.toUpperCase()}
              </Mono>
            </View>
            <View style={{
              paddingHorizontal: 10, paddingVertical: 6,
              backgroundColor: c.accent, borderRadius: 8,
            }}>
              <Mono style={{
                fontSize: 10.5, fontFamily: FONTS.monoBold,
                color: theme === 'neon' ? '#0a0a0a' : '#fff',
              }}>
                VOTE: {bill.vote}
              </Mono>
            </View>
          </View>
        </View>

        {/* AI summary card */}
        <View style={[{
          marginTop: 16, padding: 18, borderRadius: 18, backgroundColor: c.card,
        }, c.shadow]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <View style={{
              width: 24, height: 24, borderRadius: 7, backgroundColor: c.ink,
              alignItems: 'center', justifyContent: 'center',
            }}>
              <Mono style={{ fontSize: 11, color: c.bg, fontFamily: FONTS.monoBold }}>AI</Mono>
            </View>
            <Eyebrow>plain english · 30 sec read</Eyebrow>
            <View style={{ marginLeft: 'auto' }}>
              <View style={{
                paddingHorizontal: 9, paddingVertical: 4, borderRadius: 999,
                backgroundColor: c.bg2, borderWidth: 0.5, borderColor: c.line,
              }}>
                <Mono style={{ fontSize: 9.5, color: c.ink2, letterSpacing: 0.4 }}>↻ slangier</Mono>
              </View>
            </View>
          </View>
          <Serif style={{ fontSize: 22, lineHeight: 29, color: c.ink }}>
            "{bill.tldr}"
          </Serif>
          <Sans style={{ marginTop: 14, fontSize: 14.5, lineHeight: 22, color: c.ink2 }}>
            {bill.summary}
          </Sans>
        </View>

        {/* Tabs */}
        <View style={{
          marginTop: 22, flexDirection: 'row', gap: 6, padding: 4,
          backgroundColor: c.bg2, borderRadius: 12,
        }}>
          {(['summary', 'amendments', 'timeline'] as const).map(id => {
            const isActive = tab === id;
            const label = id === 'amendments' ? `amendments · ${bill.amendments}` : id;
            return (
              <Pressable
                key={id}
                onPress={() => setTab(id)}
                style={[{
                  flex: 1, height: 36, borderRadius: 9,
                  backgroundColor: isActive ? c.card : 'transparent',
                  alignItems: 'center', justifyContent: 'center',
                }, isActive ? c.shadow : null]}
              >
                <Sans weight="semibold" style={{
                  fontSize: 12.5, color: isActive ? c.ink : c.ink3,
                  textTransform: 'capitalize' as const,
                }}>{label}</Sans>
              </Pressable>
            );
          })}
        </View>

        {/* Tab content */}
        <View style={{ marginTop: 16 }}>
          {tab === 'summary' ? (
            <View style={{ gap: 12 }}>
              <ArgRow side="for" text={bill.why} />
              <ArgRow side="against" text={bill.against} />
              <View style={{ marginTop: 4, flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
                {bill.tags.map(t => <Chip key={t} label={`#${t}`} />)}
              </View>
            </View>
          ) : null}

          {tab === 'amendments' ? (
            <View style={{ gap: 10 }}>
              <Pressable
                onPress={() => setShowAmend(true)}
                style={({ pressed }) => ({
                  borderWidth: 1.5, borderStyle: 'dashed', borderColor: c.line,
                  padding: 14, borderRadius: 14,
                  opacity: pressed ? 0.7 : 1,
                })}
              >
                <Sans weight="semibold" style={{ color: c.accent, fontSize: 14 }}>+ Propose an amendment</Sans>
                <Sans style={{ fontSize: 12, color: c.ink3, marginTop: 4 }}>
                  Write rough — our AI cleans grammar + formal phrasing.
                </Sans>
              </Pressable>
              {amendments.map((a, i) => <AmendmentRow key={i} amendment={a} />)}
            </View>
          ) : null}

          {tab === 'timeline' ? <FullTimeline bill={bill} /> : null}
        </View>
      </ScrollView>

      {/* Sticky vote bar */}
      <View style={{ paddingHorizontal: 14, paddingTop: 10, paddingBottom: 24 }}>
        <View style={[{
          backgroundColor: c.card, borderRadius: 18, padding: 8,
          flexDirection: 'row', gap: 8,
        }, c.shadow]}>
          <VoteBtn kind="down" active={voted === 'down'} onPress={() => setVoted('down')} />
          <VoteBtn kind="up" active={voted === 'up'} onPress={() => setVoted('up')} />
        </View>
      </View>

      <Modal
        visible={showAmend}
        animationType="slide"
        transparent
        onRequestClose={() => setShowAmend(false)}
      >
        <AmendmentComposer onClose={() => setShowAmend(false)} />
      </Modal>
    </View>
  );
}

function VoteBtn({ kind, active, onPress }: { kind: 'up' | 'down'; active: boolean; onPress: () => void }) {
  const { c } = useTheme();
  const color = kind === 'up' ? c.good : c.bad;
  const bg = active ? color : 'transparent';
  const fg = active ? '#fff' : c.ink;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1, height: 50, borderRadius: 12, backgroundColor: bg,
        alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 6,
        opacity: pressed ? 0.85 : 1,
      })}
    >
      <Text style={{ fontSize: 18 }}>{kind === 'up' ? '👍' : '👎'}</Text>
      <Text style={{ fontFamily: FONTS.sansBold, fontSize: 15, color: fg }}>
        {kind === 'up' ? 'Yeah' : 'Nah'}
      </Text>
    </Pressable>
  );
}

function ArgRow({ side, text }: { side: 'for' | 'against'; text: string }) {
  const { c } = useTheme();
  const isFor = side === 'for';
  return (
    <View style={[{
      padding: 14, borderRadius: 14, backgroundColor: c.card,
      flexDirection: 'row', gap: 10,
    }, c.shadow]}>
      <View style={{
        width: 28, height: 28, borderRadius: 8,
        backgroundColor: isFor ? c.good : c.bad,
        alignItems: 'center', justifyContent: 'center',
      }}>
        <Mono style={{ color: '#fff', fontSize: 13, fontFamily: FONTS.monoBold }}>
          {isFor ? '+' : '−'}
        </Mono>
      </View>
      <View style={{ flex: 1 }}>
        <Eyebrow style={{ marginBottom: 4 }}>
          {isFor ? 'argument for' : 'argument against'}
        </Eyebrow>
        <Sans style={{ fontSize: 14, lineHeight: 20, color: c.ink }}>{text}</Sans>
      </View>
    </View>
  );
}

function AmendmentRow({ amendment }: { amendment: Amendment }) {
  const { c } = useTheme();
  return (
    <View style={[{
      padding: 14, borderRadius: 14, backgroundColor: c.card,
    }, c.shadow]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 }}>
        <View style={{
          width: 22, height: 22, borderRadius: 6,
          backgroundColor: c.ink, alignItems: 'center', justifyContent: 'center',
        }}>
          <Mono style={{ color: c.bg, fontSize: 10, fontFamily: FONTS.monoBold }}>@</Mono>
        </View>
        <Mono style={{ fontSize: 11, color: c.ink2 }}>{amendment.author}</Mono>
        <Mono style={{ fontSize: 10, color: c.ink3, marginLeft: 'auto' }}>▲ {amendment.upvotes}</Mono>
      </View>
      <Sans style={{ fontSize: 14, lineHeight: 20, color: c.ink }}>{amendment.text}</Sans>
    </View>
  );
}

function Timeline({ stage }: { stage: number }) {
  const { c, theme } = useTheme();
  const steps = ['Drafted', 'Committee', 'Floor', 'Passed', 'Signed'];
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      {steps.map((s, i) => {
        const on = i + 1 <= stage;
        return (
          <React.Fragment key={i}>
            <View style={{ flexDirection: 'column', alignItems: 'center', gap: 4, flex: 1 }}>
              <View style={{
                width: 22, height: 22, borderRadius: 999,
                backgroundColor: on ? c.accent : c.bg2,
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Mono style={{
                  color: on ? (theme === 'neon' ? '#0a0a0a' : '#fff') : c.ink3,
                  fontSize: 10, fontFamily: FONTS.monoBold,
                }}>
                  {on ? '✓' : i + 1}
                </Mono>
              </View>
              <Mono style={{
                fontSize: 8.5, color: on ? c.ink : c.ink3, letterSpacing: 0.4,
              }}>
                {s.toUpperCase()}
              </Mono>
            </View>
            {i < steps.length - 1 ? (
              <View style={{
                height: 2, flex: 0.6, marginTop: -16,
                backgroundColor: i + 1 < stage ? c.accent : c.line,
              }} />
            ) : null}
          </React.Fragment>
        );
      })}
    </View>
  );
}

function FullTimeline({ bill }: { bill: Bill }) {
  const { c } = useTheme();
  const events = [
    { date: bill.introduced, label: 'Introduced', detail: `Filed by ${bill.sponsor.split('(')[0].trim()}` },
    { date: 'Apr 22, 2026', label: 'First Reading', detail: 'Referred to committee' },
    { date: 'May 06, 2026', label: 'Committee Hearing', detail: '7 testimonies · 142 public comments' },
    { date: bill.vote, label: 'Floor Vote', detail: 'Upcoming · added to your cal?', upcoming: true },
  ];
  return (
    <View>
      {events.map((e, i) => (
        <View key={i} style={{ flexDirection: 'row', gap: 12, paddingBottom: 14 }}>
          <View style={{ alignItems: 'center', width: 24 }}>
            <View style={{
              width: 12, height: 12, borderRadius: 999, marginTop: 4,
              backgroundColor: e.upcoming ? 'transparent' : c.accent,
              borderWidth: e.upcoming ? 2 : 0,
              borderStyle: 'dashed', borderColor: c.accent,
            }} />
            {i < events.length - 1 ? (
              <View style={{ width: 2, flex: 1, backgroundColor: c.line, marginTop: 4 }} />
            ) : null}
          </View>
          <View style={{ flex: 1, paddingBottom: 6 }}>
            <Mono style={{ fontSize: 10, color: c.ink3, letterSpacing: 0.5 }}>
              {e.date.toUpperCase()}
            </Mono>
            <Sans weight="semibold" style={{ fontSize: 15, color: c.ink, marginTop: 2 }}>
              {e.label}
            </Sans>
            <Sans style={{ fontSize: 12.5, color: c.ink2, marginTop: 2 }}>
              {e.detail}
            </Sans>
          </View>
        </View>
      ))}
    </View>
  );
}

// ── Amendment composer modal ───────────────────────────────────
function AmendmentComposer({ onClose }: { onClose: () => void }) {
  const { c, theme } = useTheme();
  const [stage, setStage] = useState<'write' | 'cleaning' | 'review'>('write');
  const [raw, setRaw] = useState(
    "free MARTA should be for under 30 not 25, ppl in their late 20s are still broke af and need transit too plus more grads moving to ATL"
  );
  const cleaned =
    "The exemption should extend to riders aged 30 and under. Recent graduates and early-career workers — a significant share of Atlanta's transit ridership — face equivalent cost pressures and would benefit from inclusion.";

  useEffect(() => {
    if (stage === 'cleaning') {
      const t = setTimeout(() => setStage('review'), 1400);
      return () => clearTimeout(t);
    }
  }, [stage]);

  return (
    <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' }}>
      <View style={{
        backgroundColor: c.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24,
        paddingHorizontal: 18, paddingTop: 14, paddingBottom: 36,
        maxHeight: '80%',
      }}>
        <View style={{
          width: 36, height: 4, backgroundColor: c.line, borderRadius: 2,
          alignSelf: 'center', marginBottom: 14,
        }} />

        {stage === 'write' ? (
          <>
            <Eyebrow style={{ marginBottom: 6 }}>propose amendment</Eyebrow>
            <Serif style={{ fontSize: 26, color: c.ink, lineHeight: 29 }}>
              Type how you talk.{'\n'}
              <Serif italic style={{ fontSize: 26, color: c.accent }}>AI handles the rest.</Serif>
            </Serif>
            <TextInput
              value={raw}
              onChangeText={setRaw}
              multiline
              style={{
                marginTop: 14, padding: 14, borderRadius: 14,
                backgroundColor: c.card, borderWidth: 0.5, borderColor: c.line,
                fontFamily: FONTS.sans, fontSize: 15, lineHeight: 22,
                color: c.ink, minHeight: 130, textAlignVertical: 'top',
              }}
            />
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
              <Btn label="Cancel" variant="ghost" onPress={onClose} style={{ flex: 1 }} />
              <Btn label="Clean it up ✨" variant="accent" onPress={() => setStage('cleaning')} style={{ flex: 1.4 }} />
            </View>
          </>
        ) : null}

        {stage === 'cleaning' ? (
          <View style={{ paddingHorizontal: 10, paddingVertical: 30, alignItems: 'center' }}>
            <Serif style={{ fontSize: 26, color: c.ink, textAlign: 'center' }}>
              rephrasing for the record…
            </Serif>
            <View style={{
              marginTop: 18, height: 4, width: '100%',
              backgroundColor: c.bg2, borderRadius: 2, overflow: 'hidden',
            }}>
              <LoadingBar />
            </View>
            <Mono style={{ marginTop: 22, fontSize: 11, color: c.ink3, letterSpacing: 0.8 }}>
              YOUR MEANING · PRESERVED · YOUR VOICE · PRESERVED
            </Mono>
          </View>
        ) : null}

        {stage === 'review' ? (
          <>
            <Eyebrow style={{ marginBottom: 6 }}>review · before submitting</Eyebrow>
            <Serif style={{ fontSize: 24, color: c.ink, lineHeight: 26 }}>Sound right?</Serif>
            <View style={{ marginTop: 14, gap: 8 }}>
              <View style={{ padding: 12, borderRadius: 12, backgroundColor: c.bg2 }}>
                <Eyebrow style={{ marginBottom: 4 }}>your words</Eyebrow>
                <Sans style={{ fontSize: 13, color: c.ink2, lineHeight: 18 }}>{raw}</Sans>
              </View>
              <View style={[{ padding: 14, borderRadius: 12, backgroundColor: c.card }, c.shadow]}>
                <Eyebrow style={{ marginBottom: 4, color: c.accent }}>cleaned</Eyebrow>
                <Sans style={{ fontSize: 14.5, color: c.ink, lineHeight: 21 }}>{cleaned}</Sans>
              </View>
            </View>
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 14 }}>
              <Btn label="Edit" variant="ghost" onPress={() => setStage('write')} style={{ flex: 1 }} />
              <Btn label="Submit ✓" variant="accent" onPress={onClose} style={{ flex: 1.6 }} />
            </View>
          </>
        ) : null}
      </View>
    </View>
  );
}

function LoadingBar() {
  const { c } = useTheme();
  const anim = React.useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(anim, { toValue: 1, duration: 1400, useNativeDriver: true })
    );
    loop.start();
    return () => loop.stop();
  }, [anim]);
  return (
    <Animated.View
      style={{
        height: '100%', width: '60%', backgroundColor: c.accent,
        transform: [{
          translateX: anim.interpolate({ inputRange: [0, 1], outputRange: [-200, 400] }),
        }],
      }}
    />
  );
}
