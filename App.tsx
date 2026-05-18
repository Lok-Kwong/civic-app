import React, { useEffect, useMemo, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts as useInstrumentSerif,
  InstrumentSerif_400Regular,
  InstrumentSerif_400Regular_Italic,
} from '@expo-google-fonts/instrument-serif';
import {
  Geist_400Regular,
  Geist_500Medium,
  Geist_600SemiBold,
  Geist_700Bold,
} from '@expo-google-fonts/geist';
import {
  JetBrainsMono_400Regular,
  JetBrainsMono_500Medium,
  JetBrainsMono_600SemiBold,
} from '@expo-google-fonts/jetbrains-mono';

import { ThemeContext, ThemeId, THEMES } from './src/theme';
import { BILLS } from './src/data';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { MapScreen } from './src/screens/MapScreen';
import { RepsScreen } from './src/screens/RepsScreen';
import { FeedScreen } from './src/screens/FeedScreen';
import { BillDetailScreen } from './src/screens/BillDetailScreen';
import { TrackedScreen } from './src/screens/TrackedScreen';
import { TabId } from './src/components/TabBar';

SplashScreen.preventAutoHideAsync().catch(() => {});

type Screen = 'onboarding' | 'map' | 'reps' | 'feed' | 'tracked' | 'detail';

export default function App() {
  const [fontsLoaded] = useInstrumentSerif({
    InstrumentSerif_400Regular,
    InstrumentSerif_400Regular_Italic,
    Geist_400Regular,
    Geist_500Medium,
    Geist_600SemiBold,
    Geist_700Bold,
    JetBrainsMono_400Regular,
    JetBrainsMono_500Medium,
    JetBrainsMono_600SemiBold,
  });

  const [theme, setTheme] = useState<ThemeId>('civic');
  const [screen, setScreen] = useState<Screen>('onboarding');
  const [countyId, setCountyId] = useState<string>('fulton');
  const [openBillId, setOpenBillId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>('feed');
  const [feedMode, setFeedMode] = useState<'scroll' | 'swipe'>('scroll');

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync().catch(() => {});
  }, [fontsLoaded]);

  const themeValue = useMemo(
    () => ({ theme, setTheme, c: THEMES[theme] }),
    [theme]
  );

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: THEMES.civic.bg, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={THEMES.civic.ink} />
      </View>
    );
  }

  const onTab = (tab: TabId) => {
    setActiveTab(tab);
    if (tab === 'feed') setScreen('feed');
    else if (tab === 'map') setScreen('map');
    else if (tab === 'reps') setScreen('reps');
    else setScreen('tracked');
  };

  const cycleTheme = () => {
    const order: ThemeId[] = ['civic', 'sage', 'neon'];
    setTheme(order[(order.indexOf(theme) + 1) % order.length]);
  };

  const cycleMode = () => setFeedMode(m => (m === 'scroll' ? 'swipe' : 'scroll'));

  const openBill = (id: string) => { setOpenBillId(id); setScreen('detail'); };
  const closeBill = () => { setScreen('feed'); setOpenBillId(null); };

  const bill = openBillId ? BILLS.find(b => b.id === openBillId) : null;

  let body: React.ReactNode = null;
  if (screen === 'onboarding') {
    body = <OnboardingScreen onConfirm={(cid) => { setCountyId(cid); setScreen('reps'); }} />;
  } else if (screen === 'map') {
    body = (
      <MapScreen
        onBack={() => setScreen(activeTab === 'map' ? 'feed' : 'onboarding')}
        onConfirm={(cid) => { setCountyId(cid); setScreen('reps'); }}
        initialSelected={countyId}
      />
    );
  } else if (screen === 'reps') {
    body = (
      <RepsScreen
        onBack={() => setScreen('map')}
        onNext={() => { setScreen('feed'); setActiveTab('feed'); }}
        countyId={countyId}
      />
    );
  } else if (screen === 'feed') {
    body = (
      <FeedScreen
        bills={BILLS}
        onOpenBill={openBill}
        onTab={onTab}
        activeTab={activeTab}
        onChangeMode={cycleMode}
        onChangeTheme={cycleTheme}
        theme={theme}
        modeLabel={feedMode === 'scroll' ? '⇅ SCROLL' : '↔ SWIPE'}
      />
    );
  } else if (screen === 'tracked') {
    body = <TrackedScreen onOpenBill={openBill} activeTab={activeTab} onTab={onTab} bills={BILLS} />;
  } else if (screen === 'detail' && bill) {
    body = <BillDetailScreen bill={bill} onBack={closeBill} />;
  }

  return (
    <SafeAreaProvider>
      <ThemeContext.Provider value={themeValue}>
        <View style={{ flex: 1, backgroundColor: THEMES[theme].bg }}>
          <StatusBar style={theme === 'neon' ? 'light' : 'dark'} />
          {body}
        </View>
      </ThemeContext.Provider>
    </SafeAreaProvider>
  );
}
