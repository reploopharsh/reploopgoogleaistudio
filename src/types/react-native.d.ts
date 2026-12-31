declare module 'react-native' {
  import * as React from 'react';

  export type ColorValue = string;

  export type MeasureInWindowOnSuccessCallback = (
    x: number,
    y: number,
    width: number,
    height: number,
  ) => void;

  export type MeasureOnSuccessCallback = (
    x: number,
    y: number,
    width: number,
    height: number,
    pageX: number,
    pageY: number,
  ) => void;

  export type MeasureLayoutOnSuccessCallback = (
    left: number,
    top: number,
    width: number,
    height: number,
  ) => void;

  export type DimensionValue = number | 'auto' | `${number}%` | null;

  export type AccessibilityRole =
    | 'none'
    | 'button'
    | 'link'
    | 'search'
    | 'image'
    | 'keyboardkey'
    | 'text'
    | 'adjustable'
    | 'imagebutton'
    | 'header'
    | 'summary'
    | 'alert'
    | 'checkbox'
    | 'combobox'
    | 'menu'
    | 'menubar'
    | 'menuitem'
    | 'progressbar'
    | 'radio'
    | 'radiogroup'
    | 'scrollbar'
    | 'spinbutton'
    | 'switch'
    | 'tab'
    | 'tablist'
    | 'timer'
    | 'toolbar';

  export interface AccessibilityState {
    disabled?: boolean;
    selected?: boolean;
    checked?: boolean | 'mixed';
    busy?: boolean;
    expanded?: boolean;
  }

  export interface AccessibilityValue {
    min?: number;
    max?: number;
    now?: number;
    text?: string;
  }

  export interface AccessibilityActionInfo {
    name: string;
    label?: string;
  }

  export interface AccessibilityActionEvent {
    nativeEvent: {
      actionName: string;
    };
  }

  export interface AccessibilityProps {
    accessible?: boolean;
    accessibilityLabel?: string;
    accessibilityHint?: string;
    accessibilityRole?: AccessibilityRole;
    accessibilityState?: AccessibilityState;
    accessibilityValue?: AccessibilityValue;
    accessibilityActions?: readonly AccessibilityActionInfo[];
    onAccessibilityAction?: (event: AccessibilityActionEvent) => void;
    'aria-label'?: string;
    'aria-hidden'?: boolean;
    'aria-current'?: boolean | 'page' | 'step' | 'location' | 'date' | 'time';
  }

  export interface ViewStyle {
    alignContent?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'space-between' | 'space-around';
    alignItems?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
    alignSelf?: 'auto' | 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
    backgroundColor?: ColorValue;
    borderColor?: ColorValue;
    borderRadius?: number;
    borderTopLeftRadius?: number;
    borderTopRightRadius?: number;
    borderBottomLeftRadius?: number;
    borderBottomRightRadius?: number;
    borderWidth?: number;
    borderLeftWidth?: number;
    borderBottomWidth?: number;
    bottom?: DimensionValue;
    boxShadow?: string;
    cursor?: string;
    display?: 'none' | 'flex';
    elevation?: number;
    flex?: number;
    flexBasis?: DimensionValue;
    flexDirection?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
    flexGrow?: number;
    flexShrink?: number;
    flexWrap?: 'wrap' | 'nowrap' | 'wrap-reverse';
    gap?: number;
    height?: DimensionValue;
    justifyContent?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
    left?: DimensionValue;
    margin?: DimensionValue;
    marginBottom?: DimensionValue;
    marginEnd?: DimensionValue;
    marginHorizontal?: DimensionValue;
    marginLeft?: DimensionValue;
    marginRight?: DimensionValue;
    marginStart?: DimensionValue;
    marginTop?: DimensionValue;
    marginVertical?: DimensionValue;
    maxHeight?: DimensionValue;
    maxWidth?: DimensionValue;
    minHeight?: DimensionValue;
    minWidth?: DimensionValue;
    opacity?: number;
    overflow?: 'visible' | 'hidden' | 'scroll';
    padding?: DimensionValue;
    paddingBottom?: DimensionValue;
    paddingEnd?: DimensionValue;
    paddingHorizontal?: DimensionValue;
    paddingLeft?: DimensionValue;
    paddingRight?: DimensionValue;
    paddingStart?: DimensionValue;
    paddingTop?: DimensionValue;
    paddingVertical?: DimensionValue;
    position?: 'absolute' | 'relative' | 'fixed';
    right?: DimensionValue;
    rowGap?: number;
    columnGap?: number;
    shadowColor?: ColorValue;
    shadowOffset?: { width: number; height: number };
    shadowOpacity?: number;
    shadowRadius?: number;
    top?: DimensionValue;
    transform?: Array<
      | { perspective: number }
      | { rotate: string }
      | { rotateX: string }
      | { rotateY: string }
      | { rotateZ: string }
      | { scale: number }
      | { scaleX: number }
      | { scaleY: number }
      | { translateX: number }
      | { translateY: number }
      | { skewX: string }
      | { skewY: string }
    >;
    width?: DimensionValue;
    zIndex?: number;
    [key: string]: unknown;
  }

  export interface TextStyle extends ViewStyle {
    color?: ColorValue;
    fontFamily?: string;
    fontSize?: number;
    fontStyle?: 'normal' | 'italic';
    fontVariant?: Array<'small-caps' | 'oldstyle-nums' | 'lining-nums' | 'tabular-nums' | 'proportional-nums'>;
    fontWeight?:
      | 'normal'
      | 'bold'
      | '100'
      | '200'
      | '300'
      | '400'
      | '500'
      | '600'
      | '700'
      | '800'
      | '900';
    includeFontPadding?: boolean;
    letterSpacing?: number;
    lineHeight?: number;
    textAlign?: 'auto' | 'left' | 'right' | 'center' | 'justify';
    textAlignVertical?: 'auto' | 'top' | 'bottom' | 'center';
    textDecorationLine?: 'none' | 'underline' | 'line-through' | 'underline line-through';
    textShadowColor?: ColorValue;
    textShadowOffset?: { width: number; height: number };
    textShadowRadius?: number;
    textTransform?: 'none' | 'capitalize' | 'uppercase' | 'lowercase';
    userSelect?: 'auto' | 'text' | 'none' | 'contain' | 'all';
  }

  export type StyleProp<T> =
    | T
    | null
    | undefined
    | false
    | ReadonlyArray<StyleProp<T>>;

  export interface LayoutChangeEvent {
    nativeEvent: {
      layout: {
        x: number;
        y: number;
        width: number;
        height: number;
      };
    };
  }

  export interface GestureResponderEvent {
    nativeEvent: {
      locationX: number;
      locationY: number;
      pageX: number;
      pageY: number;
    };
  }

  export interface ViewProps extends AccessibilityProps {
    children?: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    pointerEvents?: 'box-none' | 'none' | 'box-only' | 'auto';
    onLayout?: (event: LayoutChangeEvent) => void;
    testID?: string;
    nativeID?: string;
    [key: string]: unknown;
  }

  export interface TextProps extends AccessibilityProps {
    children?: React.ReactNode;
    style?: StyleProp<TextStyle>;
    numberOfLines?: number;
    selectable?: boolean;
    allowFontScaling?: boolean;
    maxFontSizeMultiplier?: number;
    testID?: string;
    [key: string]: unknown;
  }

  export interface TextInputProps extends AccessibilityProps {
    value?: string;
    onChangeText?: (text: string) => void;
    onBlur?: () => void;
    onSubmitEditing?: () => void;
    autoFocus?: boolean;
    selectTextOnFocus?: boolean;
    keyboardType?: 'default' | 'numeric' | 'number-pad' | 'decimal-pad' | 'email-address';
    keyboardAppearance?: 'default' | 'light' | 'dark';
    autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
    autoCorrect?: boolean;
    autoComplete?: string;
    textContentType?: string;
    returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send';
    underlineColorAndroid?: ColorValue;
    allowFontScaling?: boolean;
    maxFontSizeMultiplier?: number;
    maxLength?: number;
    style?: StyleProp<TextStyle>;
    placeholder?: string;
    placeholderTextColor?: ColorValue;
    selectionColor?: ColorValue;
    [key: string]: unknown;
  }

  export interface PressableAndroidRippleConfig {
    color?: ColorValue;
    borderless?: boolean;
    radius?: number;
    foreground?: boolean;
  }

  export interface PressableStateCallbackType {
    pressed: boolean;
    hovered?: boolean;
    focused?: boolean;
  }

  export interface PressableProps extends AccessibilityProps {
    children?:
      | React.ReactNode
      | ((state: PressableStateCallbackType) => React.ReactNode);
    style?:
      | StyleProp<ViewStyle>
      | ((state: PressableStateCallbackType) => StyleProp<ViewStyle>);
    onPress?: () => void;
    onPressIn?: () => void;
    onPressOut?: () => void;
    disabled?: boolean;
    android_ripple?: PressableAndroidRippleConfig | null;
    hitSlop?: number | { top?: number; left?: number; bottom?: number; right?: number };
    testID?: string;
    [key: string]: unknown;
  }

  export interface PanResponderGestureState {
    dx: number;
    dy: number;
    moveX: number;
    moveY: number;
    x0: number;
    y0: number;
  }

  export interface PanResponderInstance {
    panHandlers: Record<string, unknown>;
  }

  export const PanResponder: {
    create(config: {
      onStartShouldSetPanResponder?: (
        e: GestureResponderEvent,
        gestureState: PanResponderGestureState,
      ) => boolean;
      onMoveShouldSetPanResponder?: (
        e: GestureResponderEvent,
        gestureState: PanResponderGestureState,
      ) => boolean;
      onPanResponderGrant?: (
        e: GestureResponderEvent,
        gestureState: PanResponderGestureState,
      ) => void;
      onPanResponderMove?: (
        e: GestureResponderEvent,
        gestureState: PanResponderGestureState,
      ) => void;
      onPanResponderRelease?: (
        e: GestureResponderEvent,
        gestureState: PanResponderGestureState,
      ) => void;
      onPanResponderTerminate?: (
        e: GestureResponderEvent,
        gestureState: PanResponderGestureState,
      ) => void;
      onPanResponderTerminationRequest?: (
        e: GestureResponderEvent,
        gestureState: PanResponderGestureState,
      ) => boolean;
      onShouldBlockNativeResponder?: (
        e: GestureResponderEvent,
        gestureState: PanResponderGestureState,
      ) => boolean;
    }): PanResponderInstance;
  };

  export type ImageSourcePropType = number | { uri: string; width?: number; height?: number };

  export interface ImageStyle extends ViewStyle {
    resizeMode?: 'cover' | 'contain' | 'stretch' | 'repeat' | 'center';
    tintColor?: ColorValue;
    overlayColor?: ColorValue;
  }

  export interface ImageProps extends AccessibilityProps {
    source: ImageSourcePropType;
    style?: StyleProp<ImageStyle>;
    resizeMode?: 'cover' | 'contain' | 'stretch' | 'repeat' | 'center';
    fadeDuration?: number;
    testID?: string;
    [key: string]: unknown;
  }

  export class View extends React.Component<ViewProps> {
    measureInWindow(callback: MeasureInWindowOnSuccessCallback): void;
    measure(callback: MeasureOnSuccessCallback): void;
  }
  export class SafeAreaView extends React.Component<ViewProps> {}
  export class Text extends React.Component<TextProps> {}
  export class Image extends React.Component<ImageProps> {}
  export class TextInput extends React.Component<TextInputProps> {
    focus(): void;
    blur(): void;
  }
  export class Pressable extends React.Component<PressableProps> {}

  export interface KeyboardAvoidingViewProps extends ViewProps {
    behavior?: 'height' | 'position' | 'padding';
    keyboardVerticalOffset?: number;
    enabled?: boolean;
  }
  export class KeyboardAvoidingView extends React.Component<KeyboardAvoidingViewProps> {}

  export interface ScrollViewProps extends ViewProps {
    contentContainerStyle?: StyleProp<ViewStyle>;
    keyboardShouldPersistTaps?: 'always' | 'never' | 'handled';
    keyboardDismissMode?: 'none' | 'interactive' | 'on-drag';
    showsVerticalScrollIndicator?: boolean;
    showsHorizontalScrollIndicator?: boolean;
    bounces?: boolean;
    overScrollMode?: 'auto' | 'always' | 'never';
    scrollEnabled?: boolean;
  }
  export class ScrollView extends React.Component<ScrollViewProps> {
    scrollToEnd(options?: { animated?: boolean }): void;
  }

  export const BackHandler: {
    addEventListener(
      eventName: 'hardwareBackPress',
      handler: () => boolean | null | undefined,
    ): { remove(): void };
    exitApp(): void;
  };

  export const StatusBar: React.ComponentType<{
    barStyle?: 'default' | 'light-content' | 'dark-content';
    backgroundColor?: ColorValue;
    translucent?: boolean;
  }> & {
    currentHeight?: number;
  };

  export const StyleSheet: {
    create<T extends Record<string, ViewStyle | TextStyle>>(styles: T): T;
    absoluteFill: ViewStyle;
    absoluteFillObject: {
      position: 'absolute';
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
    };
    hairlineWidth: number;
    flatten<T>(style?: StyleProp<T>): T;
  };

  export const Platform: {
    OS: 'ios' | 'android' | 'web' | 'windows' | 'macos';
    select<T>(specifics: {
      ios?: T;
      android?: T;
      web?: T;
      native?: T;
      default?: T;
    }): T;
  };

  export function useWindowDimensions(): {
    width: number;
    height: number;
    scale: number;
    fontScale: number;
  };

  export const Dimensions: {
    get(dim: 'window' | 'screen'): {
      width: number;
      height: number;
      scale: number;
      fontScale: number;
    };
  };

  export const Easing: {
    linear: (t: number) => number;
    ease: (t: number) => number;
    quad: (t: number) => number;
    cubic: (t: number) => number;
    bezier(x1: number, y1: number, x2: number, y2: number): (t: number) => number;
    out(easing: (t: number) => number): (t: number) => number;
    inOut(easing: (t: number) => number): (t: number) => number;
  };

  export namespace Animated {
    export class Value {
      constructor(value: number);
      setValue(value: number): void;
      interpolate(config: {
        inputRange: number[];
        outputRange: number[] | string[];
        extrapolate?: 'extend' | 'clamp' | 'identity';
      }): unknown;
    }

    export interface TimingAnimationConfig {
      toValue: number;
      duration?: number;
      easing?: (value: number) => number;
      delay?: number;
      useNativeDriver: boolean;
    }

    export interface CompositeAnimation {
      start(callback?: (result: { finished: boolean }) => void): void;
      stop(): void;
      reset(): void;
    }

    export function timing(value: Value, config: TimingAnimationConfig): CompositeAnimation;
    export function parallel(
      animations: CompositeAnimation[],
      config?: { stopTogether?: boolean },
    ): CompositeAnimation;
    export function sequence(animations: CompositeAnimation[]): CompositeAnimation;
    export function stagger(time: number, animations: CompositeAnimation[]): CompositeAnimation;

    export const View: React.ComponentType<
      Omit<ViewProps, 'style'> & { style?: StyleProp<ViewStyle | Record<string, unknown>> }
    >;
    export const Text: React.ComponentType<
      Omit<TextProps, 'style'> & { style?: StyleProp<TextStyle | Record<string, unknown>> }
    >;
  }

  export const AppRegistry: {
    registerComponent(
      appKey: string,
      componentProvider: () => React.ComponentType<unknown>,
    ): void;
  };

  export function unstable_createElement(
    type: unknown,
    props?: Record<string, unknown>,
    ...children: React.ReactNode[]
  ): React.ReactElement;
}
