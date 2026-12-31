import React, { useCallback, useEffect, useState } from 'react';
import { Platform, StatusBar, StyleSheet, View } from 'react-native';
import { AIChatScreen } from './components/AIChatScreen';
import { OnboardingSequence } from './components/OnboardingSequence';
import { PaywallScreen } from './components/PaywallScreen';
import { ReferralCodeModal } from './components/ReferralCodeModal';
import { ScreenHub } from './components/ScreenHub';
import type { PostLoginScreenId } from './utils/preview';
import { DEFAULT_ANSWERS, type OnboardingAnswers } from './utils/rhythm';

type AppRoute = 'onboarding' | PostLoginScreenId;

function getInitialRoute(): { route: AppRoute; openReferral: boolean } {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    const screen = new URLSearchParams(window.location.search).get('screen');
    if (screen === 'hub' || screen === 'paywall' || screen === 'chat') {
      return { route: screen, openReferral: false };
    }
    if (screen === 'referral') {
      return { route: 'hub', openReferral: true };
    }
  }
  return { route: 'onboarding', openReferral: false };
}

export default function App() {
  const initial = getInitialRoute();
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [route, setRoute] = useState<AppRoute>(initial.route);
  const [answers, setAnswers] = useState<OnboardingAnswers>(DEFAULT_ANSWERS);
  const [authLabel, setAuthLabel] = useState<string>('Mock login');
  const [referralVisible, setReferralVisible] = useState<boolean>(initial.openReferral);
  const [appliedReferralCode, setAppliedReferralCode] = useState<string | null>(null);
  const [appliedReferralBenefit, setAppliedReferralBenefit] = useState<string | null>(null);
  const [proUnlocked, setProUnlocked] = useState<boolean>(false);

  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.body.dataset.state =
        route === 'onboarding' ? `onboarding-${stepIndex}` : route;
    }
  }, [route, stepIndex]);

  const handleLoginWithGoogle = useCallback((latestAnswers: OnboardingAnswers) => {
    setAnswers(latestAnswers);
    setAuthLabel('Google');
    setRoute('hub');
  }, []);

  const handleLoginWithEmail = useCallback(
    (email: string, latestAnswers: OnboardingAnswers) => {
      setAnswers(latestAnswers);
      setAuthLabel(email);
      setRoute('hub');
    },
    [],
  );

  const handleApplyReferral = useCallback((code: string, benefit: string) => {
    setAppliedReferralCode(code);
    setAppliedReferralBenefit(benefit);
  }, []);

  const handleReplayOnboarding = useCallback(() => {
    setReferralVisible(false);
    setStepIndex(0);
    setRoute('onboarding');
  }, []);

  const handleLogout = useCallback(() => {
    setReferralVisible(false);
    setProUnlocked(false);
    setAppliedReferralCode(null);
    setAppliedReferralBenefit(null);
    setAuthLabel('Mock login');
    setStepIndex(0);
    setRoute('onboarding');
  }, []);

  return (
    <View style={styles.appRoot}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#000000"
        translucent={Platform.OS === 'android'}
      />

      {route === 'onboarding' && (
        <OnboardingSequence
          stepIndex={stepIndex}
          onChangeStep={setStepIndex}
          onLoginWithGoogle={handleLoginWithGoogle}
          onLoginWithEmail={handleLoginWithEmail}
        />
      )}

      {route === 'hub' && (
        <ScreenHub
          authLabel={authLabel}
          appliedReferralCode={appliedReferralCode}
          proUnlocked={proUnlocked}
          onOpenPaywall={() => setRoute('paywall')}
          onOpenReferral={() => setReferralVisible(true)}
          onOpenChat={() => setRoute('chat')}
          onReplayOnboarding={handleReplayOnboarding}
          onLogout={handleLogout}
        />
      )}

      {route === 'paywall' && (
        <PaywallScreen
          appliedReferralCode={appliedReferralCode}
          appliedReferralBenefit={appliedReferralBenefit}
          initialUnlocked={proUnlocked}
          onClose={() => setRoute('hub')}
          onOpenReferral={() => setReferralVisible(true)}
          onUnlockPreview={() => setProUnlocked(true)}
        />
      )}

      {route === 'chat' && (
        <AIChatScreen
          answers={answers}
          proUnlocked={proUnlocked}
          onBack={() => setRoute('hub')}
          onOpenPaywall={() => setRoute('paywall')}
        />
      )}

      <ReferralCodeModal
        visible={referralVisible}
        initialCode={appliedReferralCode}
        onClose={() => setReferralVisible(false)}
        onApply={handleApplyReferral}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  appRoot: {
    flex: 1,
    backgroundColor: '#000000',
    width: '100%',
    ...Platform.select({
      web: {
        minHeight: '100dvh' as unknown as number,
      },
      default: {},
    }),
  },
});
