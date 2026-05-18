import React from 'react';
import { View } from 'react-native';
import Svg, { Path, G, Defs, LinearGradient, Stop, Circle, Text as SvgText } from 'react-native-svg';
import { GA_COUNTY_PATHS, GA_VIEW_W, GA_VIEW_H } from '../gaCountyPaths';
import { GA_COUNTIES, CountyMeta } from '../data';
import { useTheme } from '../theme';

const MAP_REGION_TONE: Record<string, string> = {
  NW: '#c9a87a',
  NE: '#a8b878',
  N: '#b8a890',
  METRO: '#c8624a',
  C: '#b59670',
  E: '#8a9aa8',
  W: '#a87850',
  SW: '#9aa478',
  S: '#c89a5a',
  SE: '#6a8a9a',
  NONE: '#c5b89a',
};

function getCountyMeta(id: string): CountyMeta | undefined {
  return GA_COUNTIES.find(c => c.id === id);
}

type Props = {
  selected: string | null;
  onSelect: (id: string) => void;
  height?: number;
};

export function GeorgiaCountyMap({ selected, onSelect, height = 420 }: Props) {
  const { c } = useTheme();
  const aspect = GA_VIEW_W / GA_VIEW_H;
  const width = height * aspect;

  const selectedPath = selected ? GA_COUNTY_PATHS.find(p => p.id === selected) : null;

  return (
    <View style={{ width: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <Svg
        width={width}
        height={height}
        viewBox={`0 0 ${GA_VIEW_W} ${GA_VIEW_H}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <Defs>
          <LinearGradient id="gaStateGlow" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="rgba(255,255,255,0.5)" />
            <Stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </LinearGradient>
        </Defs>

        {/* State silhouette underlay */}
        <G translateY={3}>
          {GA_COUNTY_PATHS.map(p => (
            <Path key={'sil-' + p.id} d={p.d} fill="rgba(0,0,0,0.04)" />
          ))}
        </G>

        {/* Counties */}
        {GA_COUNTY_PATHS.map(p => {
          const meta = getCountyMeta(p.id);
          const isSelected = selected === p.id;
          const baseFill = meta ? (MAP_REGION_TONE[meta.region] || MAP_REGION_TONE.NONE) : MAP_REGION_TONE.NONE;
          const fill = isSelected ? c.accent : baseFill;
          const stroke = isSelected ? c.ink : c.bg;
          return (
            <Path
              key={p.id}
              d={p.d}
              fill={fill}
              stroke={stroke}
              strokeWidth={isSelected ? 3 : 1}
              onPress={() => onSelect(p.id)}
            />
          );
        })}

        {/* Selected dot + rotating ring */}
        {selectedPath ? (
          <G>
            <Circle cx={selectedPath.cx} cy={selectedPath.cy} r={5} fill={c.ink} />
            <Circle
              cx={selectedPath.cx}
              cy={selectedPath.cy}
              r={11}
              fill="none"
              stroke={c.ink}
              strokeWidth={1.5}
              strokeDasharray="2 3"
              opacity={0.5}
            />
          </G>
        ) : null}

        {/* Compass + state badge */}
        <SvgText x={14} y={22} fontFamily="JetBrainsMono_600SemiBold" fontSize={13} fill={c.ink3}>GA</SvgText>
        <SvgText x={14} y={40} fontFamily="JetBrainsMono_400Regular" fontSize={10} fill={c.ink3}>N ↑</SvgText>
        <SvgText
          x={GA_VIEW_W - 14}
          y={GA_VIEW_H - 8}
          textAnchor="end"
          fontFamily="JetBrainsMono_400Regular"
          fontSize={9}
          fill={c.ink3}
        >
          159 COUNTIES · TAP TO SELECT
        </SvgText>
      </Svg>
    </View>
  );
}

export function lookupCounty(id: string | null | undefined): (CountyMeta & { known?: boolean }) | null {
  if (!id) return null;
  const known = GA_COUNTIES.find(c => c.id === id);
  if (known) return known;
  const path = GA_COUNTY_PATHS.find(p => p.id === id);
  if (!path) return null;
  return {
    id: path.id,
    name: path.name,
    seat: '—',
    district: '?' as any,
    region: 'NONE',
    known: false,
  };
}
