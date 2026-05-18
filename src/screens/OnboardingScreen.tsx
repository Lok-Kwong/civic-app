import React, { useState } from 'react';
import { View, TextInput, Pressable, Text, KeyboardAvoidingView, Platform } from 'react-native';
import { useTheme, FONTS } from '../theme';
import { ZIP_LOOKUP } from '../data';
import { GeorgiaCountyMap, lookupCounty } from '../components/GeorgiaCountyMap';
import { Serif, Eyebrow, Mono, Sans, Btn } from '../components/primitives';
import { ArrowRight } from '../components/icons';

type Props = {
  onConfirm: (countyId: string) => void;
};

export function OnboardingScreen({ onConfirm }: Props) {
  const { c, theme } = useTheme();
  const [selected, setSelected] = useState<string | null>(null);
  const [zip, setZip] = useState('');
  const validZip = /^\d{5}$/.test(zip);

  const county = selected ? lookupCounty(selected) : null;

  const submitZip = () => {
    const cid = ZIP_LOOKUP[zip] || 'fulton'; // Hack for now, default to Fulton if ZIP not found = Find an API to do this properly
    onConfirm(cid);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={{ flex: 1, backgroundColor: c.bg }}>
        {/* status spacer */}
        <View style={{ height: 56 }} />

        {/* hero */}
        <View style={{ paddingHorizontal: 24, paddingTop: 12 }}>
          <Eyebrow style={{ marginBottom: 10 }}>civic ∘ ga ∘ v0.3</Eyebrow>
          <Serif style={{ fontSize: 38, color: c.ink }}>
            Politics, in plain English.
          </Serif>
          <Sans style={{ fontSize: 13.5, lineHeight: 19, color: c.ink2, marginTop: 8 }}>
            Tap your county — we'll pull every bill, every rep, every vote.
          </Sans>
        </View>

        {/* map */}
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12, paddingTop: 4, minHeight: 0 }}>
          <GeorgiaCountyMap
            selected={selected}
            onSelect={(id) => { setSelected(id); setZip(''); }}
            height={420}
          />
        </View>

        {/* bottom action area */}
        <View style={{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: 28 }}>
          {county ? (
            <View style={[{
              backgroundColor: c.card, borderRadius: 24, padding: 14,
              flexDirection: 'row', alignItems: 'center', gap: 12,
            }, c.shadow]}>
              <View style={{
                width: 44, height: 44, borderRadius: 12, backgroundColor: c.accent,
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Mono style={{ color: theme === 'neon' ? '#0a0a0a' : '#fff', fontSize: 11, fontFamily: FONTS.monoBold }}>
                  D{county.district}
                </Mono>
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Serif style={{ fontSize: 20, lineHeight: 22, color: c.ink }}>{county.name} County</Serif>
                <Mono style={{ fontSize: 10.5, color: c.ink3, marginTop: 4, letterSpacing: 0.5 }}>
                  {county.seat.toUpperCase()} · GA-{county.district}
                </Mono>
              </View>
              <Btn
                label="That's me →"
                variant="accent"
                height={44}
                onPress={() => onConfirm(county.id)}
                style={{ paddingHorizontal: 16, borderRadius: 12 }}
                textStyle={{ fontSize: 14 }}
              />
            </View>
          ) : (
            <View style={[{
              backgroundColor: c.card, borderRadius: 16, padding: 6,
              flexDirection: 'row', gap: 6, alignItems: 'center',
            }, c.shadow]}>
              <Eyebrow style={{ paddingLeft: 12, paddingRight: 10 }}>or input your ZIP</Eyebrow>
              <TextInput
                value={zip}
                onChangeText={(text) => setZip(text.replace(/\D/g, '').slice(0, 5))}
                onSubmitEditing={() => { if (validZip) submitZip(); }}
                placeholder="30303"
                placeholderTextColor={c.ink3}
                keyboardType="number-pad"
                inputMode="numeric"
                style={{
                  flex: 1, height: 44, paddingHorizontal: 4,
                  fontFamily: FONTS.monoMed, fontSize: 18, color: c.ink, letterSpacing: 1,
                }}
              />
              <Pressable
                onPress={validZip ? submitZip : undefined}
                style={({ pressed }) => ({
                  height: 40, width: 40, borderRadius: 10,
                  backgroundColor: validZip ? c.accent : c.bg2,
                  alignItems: 'center', justifyContent: 'center',
                  opacity: validZip ? (pressed ? 0.8 : 1) : 0.7,
                })}
              >
                <ArrowRight size={16} color={validZip ? (theme === 'neon' ? '#0a0a0a' : '#fff') : c.ink3} />
              </Pressable>
            </View>
          )}

          {!county ? (
            <View style={{
              paddingTop: 14, flexDirection: 'row', alignItems: 'center',
              gap: 10, justifyContent: 'center',
            }}>
              <View style={{ width: 5, height: 5, borderRadius: 999, backgroundColor: c.accent }} />
              <Mono style={{ fontSize: 10, color: c.ink3, letterSpacing: 1 }}>
                112,184 GEORGIANS ON CIVIC
              </Mono>
            </View>
          ) : null}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
