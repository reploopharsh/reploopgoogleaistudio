import React, { useEffect, useRef, useState } from 'react';
import {
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import {
  CHAT_QUICK_PROMPTS,
  buildCoachReply,
  buildWelcomeCoachMessage,
  type ChatMessage,
} from '../utils/preview';
import type { OnboardingAnswers } from '../utils/rhythm';
import { AtmosphericGlow } from './AtmosphericGlow';
import { BrandLogo } from './BrandLogo';
import { ChevronLeftGlyph, SendGlyph, SparkGlyph } from './InlineGlyphs';

const FONT_FAMILY = Platform.select({
  web: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
  ios: 'System',
  android: 'sans-serif',
  default: 'System',
});

interface AIChatScreenProps {
  answers: OnboardingAnswers;
  proUnlocked?: boolean;
  onBack: () => void;
  onOpenPaywall: () => void;
}

export function AIChatScreen({
  answers,
  proUnlocked = false,
  onBack,
  onOpenPaywall,
}: AIChatScreenProps) {
  const { width } = useWindowDimensions();
  const isWide = width >= 640;
  const isCompact = width < 365;
  const androidTopInset = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) : 0;

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-0',
      role: 'assistant',
      text: buildWelcomeCoachMessage(answers),
    },
  ]);
  const [draft, setDraft] = useState<string>('');
  const [isThinking, setIsThinking] = useState<boolean>(false);

  const scrollRef = useRef<ScrollView | null>(null);
  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const sub =
      Platform.OS === 'android'
        ? BackHandler.addEventListener('hardwareBackPress', () => {
            onBack();
            return true;
          })
        : null;
    return () => {
      sub?.remove();
      if (replyTimerRef.current) {
        clearTimeout(replyTimerRef.current);
      }
    };
  }, [onBack]);

  useEffect(() => {
    const timer = setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 60);
    return () => clearTimeout(timer);
  }, [messages, isThinking]);

  const sendMessage = (rawText: string) => {
    const text = rawText.trim();
    if (!text || isThinking) {
      return;
    }
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setDraft('');
    setIsThinking(true);

    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current);
    }
    replyTimerRef.current = setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        text: buildCoachReply(text, answers),
      };
      setMessages((prev) => [...prev, replyMsg]);
      setIsThinking(false);
    }, 340);
  };

  const hasUserMessages = messages.some((m) => m.role === 'user');
  const canSend = draft.trim().length > 0 && !isThinking;

  return (
    <SafeAreaView style={styles.root} testID="ai-chat-screen">
      <AtmosphericGlow theme="emerald-deep" />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.shell}
      >
        {/* Minimal chat header */}
        <View
          style={[
            styles.header,
            isCompact && styles.headerCompact,
            isWide && styles.headerWide,
            androidTopInset > 0 && { paddingTop: androidTopInset + 10 },
          ]}
        >
          <Pressable
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Back to hub"
            hitSlop={8}
            android_ripple={{ color: 'rgba(255,255,255,0.12)', borderless: false }}
            style={({ pressed }) => [styles.backBtn, pressed && styles.pressedFade]}
          >
            <ChevronLeftGlyph size={16} color="rgba(255,255,255,0.68)" />
            <Text style={styles.backText} maxFontSizeMultiplier={1.2}>
              Back
            </Text>
          </Pressable>

          <View style={styles.titleWrap}>
            <BrandLogo size={20} variant="inline" />
            <Text style={styles.headerTitle} maxFontSizeMultiplier={1.2}>
              REPLOOP AI
            </Text>
          </View>

          <View style={styles.headerRight}>
            <Pressable
              onPress={onOpenPaywall}
              accessibilityRole="button"
              accessibilityLabel="Open Pro paywall"
              hitSlop={8}
              android_ripple={{ color: 'rgba(255,255,255,0.14)', borderless: false }}
              style={({ pressed }) => [
                styles.proBtn,
                proUnlocked && styles.proBtnActive,
                pressed && styles.pressedFade,
              ]}
            >
              <SparkGlyph
                size={11}
                color={proUnlocked ? '#0A0A0A' : 'rgba(255,255,255,0.85)'}
              />
              <Text
                style={[styles.proBtnText, proUnlocked && styles.proBtnTextActive]}
                maxFontSizeMultiplier={1.1}
              >
                {proUnlocked ? 'Pro' : 'Upgrade'}
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Scrollable ChatGPT-style thread */}
        <ScrollView
          ref={scrollRef}
          style={styles.thread}
          contentContainerStyle={[
            styles.threadContent,
            isWide ? styles.containerWide : styles.containerMobile,
            isCompact && styles.containerCompact,
          ]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
          bounces={false}
          overScrollMode="never"
        >
          {messages.map((msg) =>
            msg.role === 'user' ? (
              <View key={msg.id} style={styles.userRow}>
                <View style={styles.userBubble}>
                  <Text style={styles.userText}>{msg.text}</Text>
                </View>
              </View>
            ) : (
              <View key={msg.id} style={styles.assistantRow}>
                <View style={styles.assistantSender}>
                  <BrandLogo size={17} variant="inline" />
                  <Text style={styles.assistantName} maxFontSizeMultiplier={1.15}>
                    REPLOOP AI
                  </Text>
                </View>
                <Text style={styles.assistantText}>{msg.text}</Text>
              </View>
            ),
          )}

          {isThinking && (
            <View style={styles.assistantRow}>
              <View style={styles.assistantSender}>
                <BrandLogo size={17} variant="inline" />
                <Text style={styles.assistantName} maxFontSizeMultiplier={1.15}>
                  REPLOOP AI
                </Text>
              </View>
              <Text style={styles.thinkingText}>Thinking…</Text>
            </View>
          )}
        </ScrollView>

        {/* Pinned quick prompts & composer */}
        <View
          style={[
            styles.composerArea,
            isWide ? styles.containerWide : styles.containerMobile,
            isCompact && styles.containerCompact,
          ]}
        >
          {!hasUserMessages && (
            <View style={styles.promptRow}>
              {CHAT_QUICK_PROMPTS.map((prompt) => (
                <Pressable
                  key={prompt}
                  onPress={() => sendMessage(prompt)}
                  accessibilityRole="button"
                  accessibilityLabel={prompt}
                  android_ripple={{ color: 'rgba(255,255,255,0.14)', borderless: false }}
                  style={({ pressed, hovered }) => [
                    styles.promptChip,
                    hovered && styles.promptChipHovered,
                    pressed && styles.pressedScale,
                  ]}
                >
                  <Text
                    style={styles.promptText}
                    numberOfLines={1}
                    maxFontSizeMultiplier={1.15}
                  >
                    {prompt}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}

          <View style={styles.composerPill}>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              onSubmitEditing={() => sendMessage(draft)}
              placeholder="Ask REPLOOP AI…"
              placeholderTextColor="rgba(255,255,255,0.38)"
              returnKeyType="send"
              keyboardAppearance="dark"
              underlineColorAndroid="transparent"
              selectionColor="#FFFFFF"
              maxLength={400}
              maxFontSizeMultiplier={1.2}
              accessibilityLabel="Message REPLOOP AI"
              style={styles.composerInput}
            />

            <Pressable
              onPress={() => sendMessage(draft)}
              disabled={!canSend}
              accessibilityRole="button"
              accessibilityLabel="Send message"
              accessibilityState={{ disabled: !canSend }}
              android_ripple={{ color: 'rgba(0,0,0,0.15)', borderless: true, radius: 20 }}
              style={({ pressed }) => [
                styles.sendBtn,
                !canSend && styles.sendBtnDisabled,
                pressed && canSend && styles.pressedScale,
              ]}
            >
              <SendGlyph size={16} color={canSend ? '#0A0A0A' : 'rgba(255,255,255,0.4)'} />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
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
  shell: {
    flex: 1,
    width: '100%',
    zIndex: 10,
  },
  header: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  headerCompact: {
    paddingHorizontal: 14,
    paddingTop: 8,
  },
  headerWide: {
    paddingTop: 22,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minHeight: 40,
    minWidth: 68,
    paddingHorizontal: 6,
    marginLeft: -6,
    borderRadius: 10,
    overflow: 'hidden',
    ...Platform.select({
      web: { cursor: 'pointer' },
      default: {},
    }),
  },
  backText: {
    fontFamily: FONT_FAMILY,
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.68)',
    includeFontPadding: false,
  },
  titleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  headerTitle: {
    fontFamily: FONT_FAMILY,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.75,
    color: '#FFFFFF',
    includeFontPadding: false,
  },
  headerRight: {
    minWidth: 68,
    alignItems: 'flex-end',
  },
  proBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minHeight: 32,
    paddingHorizontal: 10,
    borderRadius: 999,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    ...Platform.select({
      web: { cursor: 'pointer' },
      default: {},
    }),
  },
  proBtnActive: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FFFFFF',
  },
  proBtnText: {
    fontFamily: FONT_FAMILY,
    fontSize: 11.5,
    fontWeight: '600',
    color: '#FFFFFF',
    includeFontPadding: false,
  },
  proBtnTextActive: {
    color: '#0A0A0A',
  },
  pressedFade: {
    opacity: 0.68,
  },
  pressedScale: {
    transform: [{ scale: 0.96 }],
  },
  thread: {
    flex: 1,
    width: '100%',
  },
  threadContent: {
    flexGrow: 1,
    width: '100%',
    alignSelf: 'center',
    paddingTop: 18,
    paddingBottom: 16,
    gap: 18,
  },
  containerMobile: {
    maxWidth: 440,
    paddingHorizontal: 18,
  },
  containerCompact: {
    paddingHorizontal: 14,
  },
  containerWide: {
    maxWidth: 520,
    paddingHorizontal: 22,
  },
  assistantRow: {
    alignItems: 'flex-start',
    gap: 6,
    paddingRight: 16,
  },
  assistantSender: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  assistantName: {
    fontFamily: FONT_FAMILY,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: 'rgba(255,255,255,0.78)',
    includeFontPadding: false,
  },
  assistantText: {
    fontFamily: FONT_FAMILY,
    fontSize: 15,
    lineHeight: 22,
    color: 'rgba(255,255,255,0.9)',
    includeFontPadding: false,
  },
  thinkingText: {
    fontFamily: FONT_FAMILY,
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.48)',
    includeFontPadding: false,
  },
  userRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '100%',
    paddingLeft: 44,
  },
  userBubble: {
    paddingHorizontal: 15,
    paddingVertical: 11,
    borderRadius: 18,
    borderBottomRightRadius: 5,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
  },
  userText: {
    fontFamily: FONT_FAMILY,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '500',
    color: '#FFFFFF',
    includeFontPadding: false,
  },
  composerArea: {
    width: '100%',
    alignSelf: 'center',
    paddingTop: 8,
    paddingBottom: Platform.OS === 'android' ? 18 : 16,
    gap: 10,
  },
  promptRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  promptChip: {
    minHeight: 36,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      web: { cursor: 'pointer' },
      default: {},
    }),
  },
  promptChipHovered: {
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  promptText: {
    fontFamily: FONT_FAMILY,
    fontSize: 12.5,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.82)',
    includeFontPadding: false,
  },
  composerPill: {
    width: '100%',
    minHeight: 54,
    paddingLeft: 18,
    paddingRight: 7,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(18,20,18,0.82)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    ...Platform.select({
      web: {
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1), 0 12px 30px rgba(0,0,0,0.55)',
      },
      default: {},
    }),
  },
  composerInput: {
    flex: 1,
    minHeight: 38,
    color: '#FFFFFF',
    fontFamily: FONT_FAMILY,
    fontSize: 15,
    fontWeight: '500',
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
  sendBtn: {
    width: 38,
    height: 38,
    borderRadius: 999,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      web: { cursor: 'pointer' },
      default: {},
    }),
  },
  sendBtnDisabled: {
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
});
