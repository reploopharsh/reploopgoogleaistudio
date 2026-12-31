import React, { useEffect, useRef, useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { isValidEmail } from '../utils/rhythm';
import { CheckGlyph, GoogleGlyph, MailGlyph } from './InlineGlyphs';

const FONT_FAMILY = Platform.select({
  web: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
  ios: 'System',
  android: 'sans-serif',
  default: 'System',
});

interface AuthActionGroupProps {
  context: 'save' | 'returning';
  onGooglePress?: () => void;
  onEmailSubmit?: (email: string) => void;
  secondaryFooterLabel?: string;
  onSecondaryFooterPress?: () => void;
}

type AuthSubView = 'options' | 'email' | 'selected';

export function AuthActionGroup({
  context,
  onGooglePress,
  onEmailSubmit,
  secondaryFooterLabel,
  onSecondaryFooterPress,
}: AuthActionGroupProps) {
  const [subView, setSubView] = useState<AuthSubView>('options');
  const [email, setEmail] = useState<string>('');
  const [errorText, setErrorText] = useState<string>('');
  const [chosenLabel, setChosenLabel] = useState<string>('');

  const inputRef = useRef<TextInput | null>(null);

  useEffect(() => {
    if (subView !== 'email') {
      return;
    }
    const timer = setTimeout(() => {
      inputRef.current?.focus?.();
    }, 30);
    return () => clearTimeout(timer);
  }, [subView]);

  const handleGoogle = () => {
    onGooglePress?.();
    setChosenLabel('Google');
    setErrorText('');
    setSubView('selected');
  };

  const handleOpenEmail = () => {
    setErrorText('');
    setSubView('email');
  };

  const handleSubmitEmail = () => {
    const trimmed = email.trim();
    if (!isValidEmail(trimmed)) {
      setErrorText('Enter a valid email address');
      return;
    }
    setErrorText('');
    onEmailSubmit?.(trimmed);
    setChosenLabel(trimmed);
    setSubView('selected');
  };

  const handleResetOptions = () => {
    setErrorText('');
    setSubView('options');
  };

  return (
    <View style={styles.root}>
      {subView === 'options' && (
        <View style={styles.buttonStack}>
          <Pressable
            onPress={handleGoogle}
            accessibilityRole="button"
            accessibilityLabel="Login with Google"
            android_ripple={{ color: 'rgba(0,0,0,0.1)', borderless: false }}
            style={({ pressed, hovered }) => [
              styles.googleButton,
              hovered && styles.googleButtonHovered,
              pressed && styles.buttonPressed,
            ]}
          >
            <GoogleGlyph size={18} />
            <Text style={styles.googleButtonText} maxFontSizeMultiplier={1.2}>
              Login with Google
            </Text>
          </Pressable>

          <Pressable
            onPress={handleOpenEmail}
            accessibilityRole="button"
            accessibilityLabel="Login with email"
            android_ripple={{ color: 'rgba(255,255,255,0.18)', borderless: false }}
            style={({ pressed, hovered }) => [
              styles.emailButton,
              hovered && styles.emailButtonHovered,
              pressed && styles.buttonPressed,
            ]}
          >
            <MailGlyph size={18} color="#FFFFFF" />
            <Text style={styles.emailButtonText} maxFontSizeMultiplier={1.2}>
              Login with email
            </Text>
          </Pressable>
        </View>
      )}

      {subView === 'email' && (
        <View style={styles.emailForm}>
          <TextInput
            ref={inputRef}
            value={email}
            onChangeText={(next) => {
              setEmail(next);
              if (errorText) {
                setErrorText('');
              }
            }}
            onSubmitEditing={handleSubmitEmail}
            placeholder="you@example.com"
            placeholderTextColor="rgba(255,255,255,0.36)"
            keyboardType="email-address"
            keyboardAppearance="dark"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            textContentType="emailAddress"
            returnKeyType="done"
            underlineColorAndroid="transparent"
            selectionColor="#FFFFFF"
            maxFontSizeMultiplier={1.2}
            accessibilityLabel="Email address"
            style={[
              styles.emailInput,
              errorText ? styles.emailInputError : null,
            ]}
          />

          {errorText ? (
            <Text
              accessibilityRole="alert"
              style={styles.errorText}
              maxFontSizeMultiplier={1.2}
            >
              {errorText}
            </Text>
          ) : null}

          <Pressable
            onPress={handleSubmitEmail}
            accessibilityRole="button"
            accessibilityLabel="Continue with email"
            android_ripple={{ color: 'rgba(0,0,0,0.1)', borderless: false }}
            style={({ pressed, hovered }) => [
              styles.googleButton,
              hovered && styles.googleButtonHovered,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.googleButtonText} maxFontSizeMultiplier={1.2}>
              Continue
            </Text>
          </Pressable>

          <Pressable
            onPress={handleResetOptions}
            accessibilityRole="button"
            accessibilityLabel="Back to login options"
            hitSlop={8}
            style={({ pressed }) => [
              styles.textLinkBtn,
              pressed && styles.textLinkPressed,
            ]}
          >
            <Text style={styles.textLinkLabel} maxFontSizeMultiplier={1.2}>
              Back to options
            </Text>
          </Pressable>
        </View>
      )}

      {subView === 'selected' && (
        <View style={styles.selectedCard}>
          <View style={styles.selectedHeader}>
            <View style={styles.selectedCheck}>
              <CheckGlyph size={12} color="#0A0A0A" />
            </View>
            <Text
              style={styles.selectedTitle}
              numberOfLines={1}
              maxFontSizeMultiplier={1.2}
            >
              {chosenLabel}
            </Text>
          </View>
          <Text style={styles.selectedSub} maxFontSizeMultiplier={1.2}>
            {context === 'save'
              ? 'Routine kept on this device. Ready for sign-in.'
              : 'Ready to continue with your account.'}
          </Text>
          <Pressable
            onPress={handleResetOptions}
            accessibilityRole="button"
            accessibilityLabel="Use another login option"
            hitSlop={8}
            style={({ pressed }) => [
              styles.changeOptionBtn,
              pressed && styles.textLinkPressed,
            ]}
          >
            <Text style={styles.textLinkLabel} maxFontSizeMultiplier={1.2}>
              Use another option
            </Text>
          </Pressable>
        </View>
      )}

      {subView === 'options' && secondaryFooterLabel && onSecondaryFooterPress ? (
        <Pressable
          onPress={onSecondaryFooterPress}
          accessibilityRole="button"
          accessibilityLabel={secondaryFooterLabel}
          hitSlop={8}
          style={({ pressed }) => [
            styles.textLinkBtn,
            pressed && styles.textLinkPressed,
          ]}
        >
          <Text style={styles.textLinkLabel} maxFontSizeMultiplier={1.2}>
            {secondaryFooterLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: '100%',
    gap: 10,
  },
  buttonStack: {
    width: '100%',
    gap: 10,
  },
  googleButton: {
    width: '100%',
    height: 54,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.9)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    ...Platform.select({
      web: {
        cursor: 'pointer',
        transitionProperty: 'opacity, transform',
        transitionDuration: '140ms',
      },
      default: {},
    }),
  },
  googleButtonHovered: {
    opacity: 0.93,
  },
  googleButtonText: {
    fontFamily: FONT_FAMILY,
    fontSize: 15.5,
    fontWeight: '600',
    letterSpacing: -0.2,
    color: '#0A0A0A',
    includeFontPadding: false,
  },
  emailButton: {
    width: '100%',
    height: 54,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    ...Platform.select({
      web: {
        cursor: 'pointer',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        boxShadow:
          'inset 0 1px 0 rgba(255,255,255,0.14), 0 10px 28px rgba(0,0,0,0.45)',
        transitionProperty: 'background-color, transform',
        transitionDuration: '140ms',
      },
      default: {},
    }),
  },
  emailButtonHovered: {
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  emailButtonText: {
    fontFamily: FONT_FAMILY,
    fontSize: 15.5,
    fontWeight: '500',
    letterSpacing: -0.16,
    color: '#FFFFFF',
    includeFontPadding: false,
  },
  buttonPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.9,
  },
  emailForm: {
    width: '100%',
    gap: 10,
  },
  emailInput: {
    width: '100%',
    height: 52,
    borderRadius: 16,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    color: '#FFFFFF',
    fontFamily: FONT_FAMILY,
    fontSize: 15.5,
    fontWeight: '500',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  emailInputError: {
    borderColor: 'rgba(255, 110, 102, 0.72)',
  },
  errorText: {
    fontFamily: FONT_FAMILY,
    fontSize: 12.5,
    fontWeight: '500',
    color: 'rgb(255, 138, 128)',
    paddingHorizontal: 4,
    marginTop: -4,
    includeFontPadding: false,
  },
  selectedCard: {
    width: '100%',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    gap: 6,
  },
  selectedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  selectedCheck: {
    width: 20,
    height: 20,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedTitle: {
    fontFamily: FONT_FAMILY,
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
    flexShrink: 1,
    includeFontPadding: false,
  },
  selectedSub: {
    fontFamily: FONT_FAMILY,
    fontSize: 13,
    lineHeight: 18,
    color: 'rgba(255,255,255,0.62)',
    includeFontPadding: false,
  },
  changeOptionBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    marginTop: 2,
    ...Platform.select({
      web: {
        cursor: 'pointer',
      },
      default: {},
    }),
  },
  textLinkBtn: {
    alignSelf: 'center',
    minHeight: 36,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      web: {
        cursor: 'pointer',
      },
      default: {},
    }),
  },
  textLinkPressed: {
    opacity: 0.65,
  },
  textLinkLabel: {
    fontFamily: FONT_FAMILY,
    fontSize: 13,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.5)',
    includeFontPadding: false,
  },
});
