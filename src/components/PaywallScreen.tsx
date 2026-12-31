import React, { useEffect, useState } from 'react';
import {
  BackHandler,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { PAYWALL_PLANS, type PaywallPlanId } from '../utils/preview';
import { AtmosphericGlow } from './AtmosphericGlow';
import { BrandLogo } from './BrandLogo';
import { CheckGlyph, CloseGlyph, GiftGlyph } from './InlineGlyphs';

const FONT_FAMILY = Platform.select({
  web: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
  ios: 'System',
  android: 'sans-serif',
  default: 'System',
});

const PRO_BENEFITS = [
  'Adaptive workouts tuned around every PR',
  'Live calorie & protein targets each week',
  '24/7 AI coach for swaps & recovery cues',
] as const;

interface PaywallScreenProps {
  appliedReferralCode?: string | null;
  appliedReferralBenefit?: string | null;
  initialUnlocked?: boolean;
  onClose: () => void;
  onOpenReferral: () => void;
  onUnlockPreview: (planId: PaywallPlanId) => void;
}

export function PaywallScreen({
  appliedReferralCode,
  appliedReferralBenefit,
  initialUnlocked = false,
  onClose,
  onOpenReferral,
  onUnlockPreview,
}: PaywallScreenProps) {
  const { width, height } = useWindowDimensions();
  const isWide = width >= 640;
  const isCompact = width < 365;
  const isShort = height < 700;
  const androidTopInset = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) : 0;

  const [selectedPlan, setSelectedPlan] = useState<PaywallPlanId>('annual');
  const [unlocked, setUnlocked] = useState<boolean>(initialUnlocked);
  const [restoreNote, setRestoreNote] = useState<string>('');

  useEffect(() => {
    if (Platform.OS !== 'android') {
      return;
    }
    const onHardwareBack = () => {
      onClose();
      return true;
    };
    const sub = BackHandler.addEventListener('hardwareBackPress', onHardwareBack);
    return () => sub.remove();
  }, [onClose]);

  const handleSubscribe = () => {
    setUnlocked(true);
    setRestoreNote('');
    onUnlockPreview(selectedPlan);
  };

  const handleRestore = () => {
    setRestoreNote('No active purchase found in preview mode.');
  };

  const ctaLabel =
    selectedPlan === 'annual' || appliedReferralCode
      ? 'Start Free Trial'
      : 'Continue Monthly';

  return (
    <SafeAreaView style={styles.root} testID="paywall-screen">
      <AtmosphericGlow theme="warm" />

      {!isShort && (
        <BrandLogo
          size={isWide ? 220 : 176}
          variant="watermark"
          style={styles.watermarkLayer}
        />
      )}

      <View style={styles.shell}>
        {/* Top bar */}
        <View
          style={[
            styles.header,
            isCompact && styles.headerCompact,
            isWide && styles.headerWide,
            androidTopInset > 0 && { paddingTop: androidTopInset + 10 },
          ]}
        >
          <Pressable
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Close paywall"
            hitSlop={8}
            android_ripple={{ color: 'rgba(255,255,255,0.14)', borderless: true, radius: 22 }}
            style={({ pressed }) => [styles.closeBtn, pressed && styles.pressedFade]}
          >
            <CloseGlyph size={18} color="rgba(255,255,255,0.78)" />
          </Pressable>

          <Pressable
            onPress={handleRestore}
            accessibilityRole="button"
            accessibilityLabel="Restore purchases"
            hitSlop={8}
            style={({ pressed }) => [styles.restoreBtn, pressed && styles.pressedFade]}
          >
            <Text style={styles.restoreText} maxFontSizeMultiplier={1.2}>
              Restore
            </Text>
          </Pressable>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            isWide
              ? styles.mainContainerWide
              : isCompact
                ? styles.mainContainerCompact
                : styles.mainContainerMobile,
            isShort && styles.mainContainerShort,
          ]}
          showsVerticalScrollIndicator={false}
          bounces={false}
          overScrollMode="never"
        >
          {unlocked ? (
            <View style={styles.unlockedCard}>
              <View style={styles.unlockedCheck}>
                <CheckGlyph size={15} color="#0A0A0A" />
              </View>
              <Text accessibilityRole="header" style={styles.headline}>
                REPLOOP AI unlocked
              </Text>
              <Text style={styles.subtitle}>
                Previewing the {selectedPlan === 'annual' ? 'Annual' : 'Monthly'} plan
                {appliedReferralCode ? ` with code ${appliedReferralCode}` : ''}. No real charge was made.
              </Text>
            </View>
          ) : (
            <View style={isShort ? styles.contentCompact : styles.contentStandard}>
              <View style={styles.senderRow}>
                <BrandLogo size={20} variant="inline" />
                <Text style={styles.senderLabel} maxFontSizeMultiplier={1.2}>
                  REPLOOP AI
                </Text>
                <Text style={styles.proTag} maxFontSizeMultiplier={1.2}>
                  · PRO
                </Text>
              </View>

              <Text
                accessibilityRole="header"
                style={[
                  styles.headline,
                  isWide && styles.headlineWide,
                  (isCompact || isShort) && styles.headlineCompact,
                ]}
              >
                Upgrade your coach
              </Text>
              <Text style={[styles.subtitle, isShort && styles.subtitleCompact]}>
                Workout & macro tracking stay free forever. Unlock AI coaching whenever you want it.
              </Text>

              <View style={[styles.benefitList, isShort && styles.benefitListCompact]}>
                {PRO_BENEFITS.map((item) => (
                  <View key={item} style={styles.benefitRow}>
                    <View style={styles.benefitDot}>
                      <CheckGlyph size={11} color="#0A0A0A" />
                    </View>
                    <Text style={styles.benefitText} maxFontSizeMultiplier={1.15}>
                      {item}
                    </Text>
                  </View>
                ))}
              </View>

              <View style={styles.planStack}>
                {PAYWALL_PLANS.map((plan) => {
                  const active = plan.id === selectedPlan;
                  return (
                    <Pressable
                      key={plan.id}
                      onPress={() => setSelectedPlan(plan.id)}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: active }}
                      accessibilityLabel={`${plan.title} plan ${plan.priceLabel} ${plan.cadenceLabel}`}
                      android_ripple={{
                        color: 'rgba(255,255,255,0.14)',
                        borderless: false,
                      }}
                      style={({ pressed }) => [
                        styles.planCard,
                        isShort && styles.planCardCompact,
                        active && styles.planCardActive,
                        pressed && styles.cardPressed,
                      ]}
                    >
                      <View style={styles.planLeft}>
                        <View style={styles.planTitleRow}>
                          <Text
                            style={[styles.planTitle, active && styles.planTitleActive]}
                            maxFontSizeMultiplier={1.2}
                          >
                            {plan.title}
                          </Text>
                          {plan.badgeLabel ? (
                            <View style={styles.savingsTag}>
                              <Text style={styles.savingsText} maxFontSizeMultiplier={1.1}>
                                {plan.badgeLabel}
                              </Text>
                            </View>
                          ) : null}
                        </View>
                        <Text style={styles.planDetail} maxFontSizeMultiplier={1.15}>
                          {plan.detailLabel}
                        </Text>
                      </View>

                      <View style={styles.planPriceCol}>
                        <Text style={styles.planPrice} maxFontSizeMultiplier={1.15}>
                          {plan.priceLabel}
                        </Text>
                        <Text style={styles.planCadence} maxFontSizeMultiplier={1.1}>
                          {plan.cadenceLabel}
                        </Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>

              <Pressable
                onPress={onOpenReferral}
                accessibilityRole="button"
                accessibilityLabel="Have a referral code?"
                hitSlop={6}
                style={({ pressed }) => [styles.referralRow, pressed && styles.pressedFade]}
              >
                <GiftGlyph size={14} color="rgba(255,255,255,0.7)" />
                <Text style={styles.referralText} maxFontSizeMultiplier={1.15}>
                  {appliedReferralCode
                    ? `${appliedReferralCode} applied · ${appliedReferralBenefit ?? 'Bonus active'}`
                    : 'Have a referral code?'}
                </Text>
              </Pressable>

              {restoreNote ? (
                <Text style={styles.restoreNote} maxFontSizeMultiplier={1.15}>
                  {restoreNote}
                </Text>
              ) : null}
            </View>
          )}
        </ScrollView>

        {/* Pinned primary CTA so upgrade button is always visible without scrolling */}
        <View
          style={[
            styles.pinnedFooter,
            isWide
              ? styles.mainContainerWide
              : isCompact
                ? styles.mainContainerCompact
                : styles.mainContainerMobile,
            isShort && styles.mainContainerShort,
          ]}
        >
          <Pressable
            onPress={unlocked ? onClose : handleSubscribe}
            accessibilityRole="button"
            accessibilityLabel={unlocked ? 'Done' : ctaLabel}
            android_ripple={{ color: 'rgba(0,0,0,0.1)', borderless: false }}
            style={({ pressed, hovered }) => [
              styles.primaryBtn,
              hovered && styles.primaryBtnHovered,
              pressed && styles.cardPressed,
            ]}
          >
            <Text style={styles.primaryBtnText} maxFontSizeMultiplier={1.2}>
              {unlocked ? 'Back to Hub' : ctaLabel}
            </Text>
          </Pressable>
          {!unlocked && (
            <Text style={styles.legalHint} maxFontSizeMultiplier={1.1}>
              {selectedPlan === 'annual'
                ? '7-day free trial, then $49.99/yr. Cancel anytime.'
                : 'Billed monthly. Cancel anytime in store settings.'}
            </Text>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#000000',
    width: '100%',
    minHeight: '100%',
    overflow: 'hidden',
  },
  watermarkLayer: {
    top: '8%',
  },
  shell: {
    flex: 1,
    width: '100%',
    zIndex: 10,
  },
  header: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerCompact: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  headerWide: {
    paddingTop: 22,
  },
  closeBtn: {
    width: 42,
    height: 42,
    borderRadius: 999,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      web: { cursor: 'pointer' },
      default: {},
    }),
  },
  restoreBtn: {
    minHeight: 42,
    paddingHorizontal: 8,
    justifyContent: 'center',
    alignItems: 'flex-end',
    ...Platform.select({
      web: { cursor: 'pointer' },
      default: {},
    }),
  },
  restoreText: {
    fontFamily: FONT_FAMILY,
    fontSize: 13.5,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.5)',
    includeFontPadding: false,
  },
  pressedFade: {
    opacity: 0.68,
  },
  scrollView: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 6,
    paddingBottom: 0,
  },
  mainContainerMobile: {
    maxWidth: 410,
    paddingBottom: Platform.OS === 'android' ? 20 : 18,
  },
  mainContainerCompact: {
    maxWidth: 410,
    paddingHorizontal: 18,
    paddingBottom: 16,
  },
  mainContainerShort: {
    paddingBottom: 12,
  },
  mainContainerWide: {
    maxWidth: 465,
    paddingBottom: 38,
  },
  contentStandard: {
    gap: 10,
  },
  contentCompact: {
    gap: 7,
  },
  senderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  senderLabel: {
    fontFamily: FONT_FAMILY,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.75,
    color: 'rgba(255,255,255,0.9)',
    includeFontPadding: false,
  },
  proTag: {
    fontFamily: FONT_FAMILY,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: 'rgba(255,255,255,0.48)',
    includeFontPadding: false,
  },
  headline: {
    fontFamily: FONT_FAMILY,
    fontSize: 32,
    lineHeight: 37,
    fontWeight: '700',
    letterSpacing: -0.9,
    color: '#FFFFFF',
    includeFontPadding: false,
  },
  headlineWide: {
    fontSize: 36,
    lineHeight: 41,
  },
  headlineCompact: {
    fontSize: 27,
    lineHeight: 31,
  },
  subtitle: {
    fontFamily: FONT_FAMILY,
    fontSize: 14.5,
    lineHeight: 20,
    color: 'rgba(255,255,255,0.62)',
    includeFontPadding: false,
  },
  subtitleCompact: {
    fontSize: 13.5,
    lineHeight: 18,
  },
  benefitList: {
    gap: 10,
    marginVertical: 8,
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  benefitListCompact: {
    gap: 8,
    marginVertical: 4,
    paddingVertical: 11,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  benefitDot: {
    width: 18,
    height: 18,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitText: {
    fontFamily: FONT_FAMILY,
    fontSize: 13.5,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.88)',
    flexShrink: 1,
    includeFontPadding: false,
  },
  planStack: {
    gap: 9,
  },
  planCard: {
    width: '100%',
    minHeight: 72,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    ...Platform.select({
      web: {
        cursor: 'pointer',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        transitionProperty: 'background-color, border-color, transform',
        transitionDuration: '140ms',
      },
      default: {},
    }),
  },
  planCardCompact: {
    minHeight: 62,
    paddingVertical: 11,
  },
  planCardActive: {
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderColor: '#FFFFFF',
  },
  cardPressed: {
    transform: [{ scale: 0.985 }],
  },
  planLeft: {
    flex: 1,
    gap: 4,
  },
  planTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  planTitle: {
    fontFamily: FONT_FAMILY,
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.85)',
    includeFontPadding: false,
  },
  planTitleActive: {
    color: '#FFFFFF',
  },
  savingsTag: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
  },
  savingsText: {
    fontFamily: FONT_FAMILY,
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.2,
    color: '#0A0A0A',
    includeFontPadding: false,
  },
  planDetail: {
    fontFamily: FONT_FAMILY,
    fontSize: 12.5,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.5)',
    includeFontPadding: false,
  },
  planPriceCol: {
    alignItems: 'flex-end',
    gap: 1,
  },
  planPrice: {
    fontFamily: FONT_FAMILY,
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.3,
    includeFontPadding: false,
    fontVariant: ['tabular-nums'],
  },
  planCadence: {
    fontFamily: FONT_FAMILY,
    fontSize: 11.5,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.5)',
    includeFontPadding: false,
  },
  referralRow: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    minHeight: 36,
    paddingHorizontal: 10,
    marginTop: 2,
    ...Platform.select({
      web: { cursor: 'pointer' },
      default: {},
    }),
  },
  referralText: {
    fontFamily: FONT_FAMILY,
    fontSize: 13,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.72)',
    includeFontPadding: false,
  },
  restoreNote: {
    textAlign: 'center',
    fontFamily: FONT_FAMILY,
    fontSize: 12,
    color: 'rgba(255,255,255,0.48)',
    includeFontPadding: false,
  },
  unlockedCard: {
    gap: 12,
    paddingVertical: 16,
  },
  unlockedCheck: {
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinnedFooter: {
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 10,
    gap: 8,
  },
  primaryBtn: {
    width: '100%',
    height: 54,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      web: {
        cursor: 'pointer',
        transitionProperty: 'opacity, transform',
        transitionDuration: '140ms',
      },
      default: {},
    }),
  },
  primaryBtnHovered: {
    opacity: 0.93,
  },
  primaryBtnText: {
    fontFamily: FONT_FAMILY,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: -0.2,
    color: '#0A0A0A',
    includeFontPadding: false,
  },
  legalHint: {
    textAlign: 'center',
    fontFamily: FONT_FAMILY,
    fontSize: 11.5,
    color: 'rgba(255,255,255,0.42)',
    includeFontPadding: false,
  },
});
