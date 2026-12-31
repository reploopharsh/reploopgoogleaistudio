import React, { useEffect, useRef, useState } from 'react';
import {
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { normalizeReferralCode, validateReferralCode } from '../utils/preview';
import { CheckGlyph, CloseGlyph, GiftGlyph } from './InlineGlyphs';

const FONT_FAMILY = Platform.select({
  web: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
  ios: 'System',
  android: 'sans-serif',
  default: 'System',
});

interface ReferralCodeModalProps {
  visible: boolean;
  initialCode?: string | null;
  onClose: () => void;
  onApply: (code: string, benefit: string) => void;
}

export function ReferralCodeModal({
  visible,
  initialCode,
  onClose,
  onApply,
}: ReferralCodeModalProps) {
  const [draft, setDraft] = useState<string>('');
  const [errorText, setErrorText] = useState<string>('');
  const [appliedInfo, setAppliedInfo] = useState<{ code: string; benefit: string } | null>(null);

  const inputRef = useRef<TextInput | null>(null);
  const wasVisibleRef = useRef<boolean>(false);

  useEffect(() => {
    const justOpened = visible && !wasVisibleRef.current;
    wasVisibleRef.current = visible;
    if (!visible) {
      return;
    }
    if (!justOpened) {
      return;
    }
    setErrorText('');
    setDraft(initialCode ?? '');
    setAppliedInfo(null);

    const focusTimer = setTimeout(() => {
      inputRef.current?.focus?.();
    }, 60);

    return () => {
      clearTimeout(focusTimer);
    };
  }, [visible, initialCode]);

  useEffect(() => {
    if (!visible || Platform.OS !== 'android') {
      return;
    }
    const onHardwareBack = () => {
      onClose();
      return true;
    };
    const sub = BackHandler.addEventListener('hardwareBackPress', onHardwareBack);
    return () => sub.remove();
  }, [visible, onClose]);

  useEffect(() => {
    if (!visible || Platform.OS !== 'web' || typeof window === 'undefined') {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, onClose]);

  if (!visible) {
    return null;
  }

  const handleSubmit = () => {
    const result = validateReferralCode(draft);
    if (!result.valid || !result.benefit) {
      setErrorText(result.error ?? 'Enter a valid referral code');
      return;
    }
    setErrorText('');
    setAppliedInfo({ code: result.code, benefit: result.benefit });
    onApply(result.code, result.benefit);
  };

  return (
    <View style={styles.overlay} testID="referral-modal">
      {/* Backdrop press target to dismiss */}
      <Pressable
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel="Dismiss referral code popup"
        style={styles.backdrop}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        pointerEvents="box-none"
        style={styles.centeringWrap}
      >
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconBadge, appliedInfo && styles.iconBadgeApplied]}>
              {appliedInfo ? (
                <CheckGlyph size={18} color="#0A0A0A" />
              ) : (
                <GiftGlyph size={19} color="#FFFFFF" />
              )}
            </View>

            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Close referral popup"
              hitSlop={8}
              android_ripple={{ color: 'rgba(255,255,255,0.14)', borderless: true, radius: 22 }}
              style={({ pressed }) => [styles.closeBtn, pressed && styles.pressedFade]}
            >
              <CloseGlyph size={17} color="rgba(255,255,255,0.7)" />
            </Pressable>
          </View>

          {appliedInfo ? (
            <View style={styles.contentBlock}>
              <Text accessibilityRole="header" style={styles.title}>
                {appliedInfo.code} applied
              </Text>
              <Text style={styles.subtitle}>
                {appliedInfo.benefit}. Your bonus is ready whenever you activate REPLOOP AI.
              </Text>

              <Pressable
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="Done"
                android_ripple={{ color: 'rgba(0,0,0,0.1)', borderless: false }}
                style={({ pressed, hovered }) => [
                  styles.primaryBtn,
                  hovered && styles.primaryBtnHovered,
                  pressed && styles.btnPressed,
                ]}
              >
                <Text style={styles.primaryBtnText} maxFontSizeMultiplier={1.2}>
                  Done
                </Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.contentBlock}>
              <Text accessibilityRole="header" style={styles.title}>
                Have a referral code?
              </Text>
              <Text style={styles.subtitle}>
                Enter a friend or creator code to unlock your bonus trial for REPLOOP AI.
              </Text>

              <TextInput
                ref={inputRef}
                value={draft}
                onChangeText={(next) => {
                  setDraft(normalizeReferralCode(next));
                  if (errorText) {
                    setErrorText('');
                  }
                }}
                onSubmitEditing={handleSubmit}
                placeholder="REPLOOP"
                placeholderTextColor="rgba(255,255,255,0.28)"
                autoCapitalize="characters"
                autoCorrect={false}
                returnKeyType="done"
                keyboardAppearance="dark"
                underlineColorAndroid="transparent"
                selectionColor="#FFFFFF"
                maxLength={18}
                maxFontSizeMultiplier={1.2}
                accessibilityLabel="Referral code"
                style={[styles.input, errorText ? styles.inputError : null]}
              />

              {errorText ? (
                <Text
                  accessibilityRole="alert"
                  style={styles.errorText}
                  maxFontSizeMultiplier={1.2}
                >
                  {errorText}
                </Text>
              ) : (
                <Text style={styles.hintText} maxFontSizeMultiplier={1.2}>
                  Demo codes: REPLOOP, FOUNDER, FIRSTWEEK
                </Text>
              )}

              <View style={styles.actions}>
                <Pressable
                  onPress={handleSubmit}
                  accessibilityRole="button"
                  accessibilityLabel="Apply referral code"
                  android_ripple={{ color: 'rgba(0,0,0,0.1)', borderless: false }}
                  style={({ pressed, hovered }) => [
                    styles.primaryBtn,
                    hovered && styles.primaryBtnHovered,
                    pressed && styles.btnPressed,
                  ]}
                >
                  <Text style={styles.primaryBtnText} maxFontSizeMultiplier={1.2}>
                    Apply Code
                  </Text>
                </Pressable>

                <Pressable
                  onPress={onClose}
                  accessibilityRole="button"
                  accessibilityLabel="Cancel"
                  hitSlop={6}
                  style={({ pressed }) => [styles.cancelBtn, pressed && styles.pressedFade]}
                >
                  <Text style={styles.cancelBtnText} maxFontSizeMultiplier={1.2}>
                    Cancel
                  </Text>
                </Pressable>
              </View>
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.74)',
    ...Platform.select({
      web: {
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      },
      default: {},
    }),
  },
  centeringWrap: {
    width: '100%',
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  card: {
    width: '100%',
    maxWidth: 376,
    borderRadius: 24,
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 18,
    backgroundColor: 'rgba(18,18,20,0.96)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    ...Platform.select({
      web: {
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow:
          'inset 0 1px 0 rgba(255,255,255,0.14), 0 24px 60px rgba(0,0,0,0.7)',
      },
      default: {},
    }),
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  iconBadge: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBadgeApplied: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FFFFFF',
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 999,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      web: { cursor: 'pointer' },
      default: {},
    }),
  },
  pressedFade: {
    opacity: 0.68,
  },
  contentBlock: {
    gap: 8,
  },
  title: {
    fontFamily: FONT_FAMILY,
    fontSize: 22,
    lineHeight: 27,
    fontWeight: '700',
    letterSpacing: -0.45,
    color: '#FFFFFF',
    includeFontPadding: false,
  },
  subtitle: {
    fontFamily: FONT_FAMILY,
    fontSize: 13.5,
    lineHeight: 19,
    color: 'rgba(255,255,255,0.6)',
    marginBottom: 6,
    includeFontPadding: false,
  },
  input: {
    width: '100%',
    height: 52,
    borderRadius: 15,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    color: '#FFFFFF',
    fontFamily: FONT_FAMILY,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1.6,
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
  inputError: {
    borderColor: 'rgba(255, 110, 102, 0.75)',
  },
  errorText: {
    fontFamily: FONT_FAMILY,
    fontSize: 12.5,
    fontWeight: '500',
    color: 'rgb(255, 138, 128)',
    paddingHorizontal: 2,
    includeFontPadding: false,
  },
  hintText: {
    fontFamily: FONT_FAMILY,
    fontSize: 12,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.42)',
    paddingHorizontal: 2,
    includeFontPadding: false,
  },
  actions: {
    marginTop: 8,
    gap: 6,
  },
  primaryBtn: {
    width: '100%',
    height: 52,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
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
  btnPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.9,
  },
  primaryBtnText: {
    fontFamily: FONT_FAMILY,
    fontSize: 15.5,
    fontWeight: '600',
    letterSpacing: -0.2,
    color: '#0A0A0A',
    includeFontPadding: false,
  },
  cancelBtn: {
    width: '100%',
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      web: { cursor: 'pointer' },
      default: {},
    }),
  },
  cancelBtnText: {
    fontFamily: FONT_FAMILY,
    fontSize: 13.5,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.52)',
    includeFontPadding: false,
  },
});
