import React from 'react';
import {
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
import { AtmosphericGlow } from './AtmosphericGlow';
import { BrandLogo } from './BrandLogo';
import {
  ChatGlyph,
  ChevronRightGlyph,
  GiftGlyph,
  SparkGlyph,
} from './InlineGlyphs';

const FONT_FAMILY = Platform.select({
  web: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
  ios: 'System',
  android: 'sans-serif',
  default: 'System',
});

interface ScreenHubProps {
  authLabel: string;
  appliedReferralCode?: string | null;
  proUnlocked?: boolean;
  onOpenPaywall: () => void;
  onOpenReferral: () => void;
  onOpenChat: () => void;
  onReplayOnboarding: () => void;
  onLogout: () => void;
}

export function ScreenHub({
  authLabel,
  appliedReferralCode,
  proUnlocked = false,
  onOpenPaywall,
  onOpenReferral,
  onOpenChat,
  onReplayOnboarding,
  onLogout,
}: ScreenHubProps) {
  const { width, height } = useWindowDimensions();
  const isWide = width >= 640;
  const isCompact = width < 365;
  const isShort = height < 700;
  const androidTopInset = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) : 0;

  return (
    <SafeAreaView style={styles.root} testID="screen-hub">
      <AtmosphericGlow theme="emerald" />

      {!isShort && (
        <BrandLogo
          size={isWide ? 240 : 196}
          variant="watermark"
          style={styles.watermarkLayer}
        />
      )}

      <View style={styles.shell}>
        {/* Minimal top bar matching onboarding chrome */}
        <View
          style={[
            styles.header,
            isCompact && styles.headerCompact,
            isWide && styles.headerWide,
            androidTopInset > 0 && { paddingTop: androidTopInset + 10 },
          ]}
        >
          <Text style={styles.brandWordmark} maxFontSizeMultiplier={1.2}>
            REPLOOP
          </Text>

          <Pressable
            onPress={onLogout}
            accessibilityRole="button"
            accessibilityLabel="Log out"
            hitSlop={8}
            android_ripple={{ color: 'rgba(255,255,255,0.12)', borderless: false }}
            style={({ pressed, hovered }) => [
              styles.headerLinkBtn,
              hovered && styles.headerLinkHovered,
              pressed && styles.pressedFade,
            ]}
          >
            <Text style={styles.headerLinkText} maxFontSizeMultiplier={1.2}>
              Log out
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
          <View style={styles.headingBlock}>
            <View style={styles.senderRow}>
              <BrandLogo size={20} variant="inline" />
              <Text style={styles.senderLabel} maxFontSizeMultiplier={1.2}>
                REPLOOP AI
              </Text>
              <Text
                style={styles.senderMeta}
                numberOfLines={1}
                maxFontSizeMultiplier={1.2}
              >
                · {authLabel}
              </Text>
            </View>

            <Text
              accessibilityRole="header"
              style={[
                styles.headline,
                isWide && styles.headlineWide,
                isCompact && styles.headlineCompact,
              ]}
            >
              Preview screens
            </Text>
            <Text style={styles.subtitle}>
              Tap any screen below to review and refine it one by one.
            </Text>
          </View>

          <View style={styles.cardList}>
            <Pressable
              onPress={onOpenPaywall}
              accessibilityRole="button"
              accessibilityLabel="Paywall"
              android_ripple={{ color: 'rgba(255,255,255,0.16)', borderless: false }}
              style={({ pressed, hovered }) => [
                styles.navCard,
                hovered && styles.navCardHovered,
                pressed && styles.navCardPressed,
              ]}
            >
              <View style={[styles.iconTile, styles.iconTileAccent]}>
                <SparkGlyph size={17} color="#0A0A0A" />
              </View>
              <View style={styles.navCardBody}>
                <Text style={styles.navCardTitle} maxFontSizeMultiplier={1.2}>
                  AI Coach Paywall
                </Text>
                <Text style={styles.navCardSub} maxFontSizeMultiplier={1.2}>
                  {proUnlocked ? 'Pro preview unlocked' : 'Plans, trial & freemium pitch'}
                </Text>
              </View>
              <ChevronRightGlyph size={18} color="rgba(255,255,255,0.48)" />
            </Pressable>

            <Pressable
              onPress={onOpenReferral}
              accessibilityRole="button"
              accessibilityLabel="Referral code pop-up"
              android_ripple={{ color: 'rgba(255,255,255,0.16)', borderless: false }}
              style={({ pressed, hovered }) => [
                styles.navCard,
                hovered && styles.navCardHovered,
                pressed && styles.navCardPressed,
              ]}
            >
              <View style={styles.iconTile}>
                <GiftGlyph size={18} color="#FFFFFF" />
              </View>
              <View style={styles.navCardBody}>
                <Text style={styles.navCardTitle} maxFontSizeMultiplier={1.2}>
                  Referral Code Pop-up
                </Text>
                <Text style={styles.navCardSub} maxFontSizeMultiplier={1.2}>
                  {appliedReferralCode
                    ? `Applied: ${appliedReferralCode}`
                    : 'Creator & friend code modal'}
                </Text>
              </View>
              <ChevronRightGlyph size={18} color="rgba(255,255,255,0.48)" />
            </Pressable>

            <Pressable
              onPress={onOpenChat}
              accessibilityRole="button"
              accessibilityLabel="AI Chat Screen"
              android_ripple={{ color: 'rgba(255,255,255,0.16)', borderless: false }}
              style={({ pressed, hovered }) => [
                styles.navCard,
                hovered && styles.navCardHovered,
                pressed && styles.navCardPressed,
              ]}
            >
              <View style={styles.iconTile}>
                <ChatGlyph size={18} color="#FFFFFF" />
              </View>
              <View style={styles.navCardBody}>
                <Text style={styles.navCardTitle} maxFontSizeMultiplier={1.2}>
                  AI Coach Chat
                </Text>
                <Text style={styles.navCardSub} maxFontSizeMultiplier={1.2}>
                  Workout, overload & macro chat
                </Text>
              </View>
              <ChevronRightGlyph size={18} color="rgba(255,255,255,0.48)" />
            </Pressable>
          </View>

          <Pressable
            onPress={onReplayOnboarding}
            accessibilityRole="button"
            accessibilityLabel="Replay onboarding"
            hitSlop={8}
            android_ripple={{ color: 'rgba(255,255,255,0.1)', borderless: false }}
            style={({ pressed, hovered }) => [
              styles.secondaryBtn,
              hovered && styles.secondaryBtnHovered,
              pressed && styles.pressedFade,
            ]}
          >
            <Text style={styles.secondaryBtnText} maxFontSizeMultiplier={1.2}>
              Replay onboarding flow
            </Text>
          </Pressable>
        </ScrollView>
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
    top: '13%',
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
    paddingTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerCompact: {
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  headerWide: {
    paddingTop: 24,
  },
  brandWordmark: {
    fontFamily: FONT_FAMILY,
    fontSize: 13.5,
    fontWeight: '700',
    letterSpacing: 1.8,
    color: 'rgba(255,255,255,0.88)',
    includeFontPadding: false,
  },
  headerLinkBtn: {
    minHeight: 44,
    paddingHorizontal: 8,
    marginRight: -8,
    borderRadius: 10,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'flex-end',
    ...Platform.select({
      web: { cursor: 'pointer' },
      default: {},
    }),
  },
  headerLinkHovered: {
    opacity: 0.9,
  },
  headerLinkText: {
    fontFamily: FONT_FAMILY,
    fontSize: 13.5,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.52)',
    includeFontPadding: false,
  },
  pressedFade: {
    opacity: 0.72,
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
    paddingTop: 12,
  },
  mainContainerMobile: {
    maxWidth: 410,
    paddingBottom: Platform.OS === 'android' ? 28 : 24,
  },
  mainContainerCompact: {
    maxWidth: 410,
    paddingHorizontal: 18,
    paddingBottom: 20,
  },
  mainContainerShort: {
    paddingBottom: 18,
  },
  mainContainerWide: {
    maxWidth: 465,
    paddingBottom: 44,
  },
  headingBlock: {
    marginBottom: 20,
  },
  senderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  senderLabel: {
    fontFamily: FONT_FAMILY,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.75,
    color: 'rgba(255,255,255,0.88)',
    includeFontPadding: false,
  },
  senderMeta: {
    fontFamily: FONT_FAMILY,
    fontSize: 12,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.44)',
    flexShrink: 1,
    includeFontPadding: false,
  },
  headline: {
    fontFamily: FONT_FAMILY,
    fontSize: 32,
    lineHeight: 37,
    fontWeight: '700',
    letterSpacing: -0.9,
    color: '#FFFFFF',
    marginBottom: 8,
    includeFontPadding: false,
  },
  headlineWide: {
    fontSize: 36,
    lineHeight: 41,
  },
  headlineCompact: {
    fontSize: 28,
    lineHeight: 33,
  },
  subtitle: {
    fontFamily: FONT_FAMILY,
    fontSize: 14.5,
    lineHeight: 21,
    color: 'rgba(255,255,255,0.62)',
    includeFontPadding: false,
  },
  cardList: {
    gap: 10,
    marginBottom: 14,
  },
  navCard: {
    width: '100%',
    minHeight: 72,
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    ...Platform.select({
      web: {
        cursor: 'pointer',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        boxShadow:
          'inset 0 1px 0 rgba(255,255,255,0.1), 0 10px 26px rgba(0,0,0,0.4)',
        transitionProperty: 'background-color, border-color, transform',
        transitionDuration: '140ms',
      },
      default: {},
    }),
  },
  navCardHovered: {
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderColor: 'rgba(255,255,255,0.22)',
  },
  navCardPressed: {
    backgroundColor: 'rgba(255,255,255,0.16)',
    transform: [{ scale: 0.985 }],
  },
  iconTile: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconTileAccent: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FFFFFF',
  },
  navCardBody: {
    flex: 1,
    gap: 3,
  },
  navCardTitle: {
    fontFamily: FONT_FAMILY,
    fontSize: 15.5,
    fontWeight: '600',
    letterSpacing: -0.2,
    color: '#FFFFFF',
    includeFontPadding: false,
  },
  navCardSub: {
    fontFamily: FONT_FAMILY,
    fontSize: 12.5,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.54)',
    includeFontPadding: false,
  },
  secondaryBtn: {
    width: '100%',
    minHeight: 46,
    borderRadius: 14,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      web: { cursor: 'pointer' },
      default: {},
    }),
  },
  secondaryBtnHovered: {
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  secondaryBtnText: {
    fontFamily: FONT_FAMILY,
    fontSize: 13.5,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.5)',
    includeFontPadding: false,
  },
});
