import React from 'react';
import { Image, Platform, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

export const BRAND_LOGO_URI = '/assets/aistudio/WhatsApp_Image_2026-06-17_at_12.19.54_ca0c7673.jpeg';

interface BrandLogoProps {
  size: number;
  variant?: 'hero' | 'inline' | 'watermark';
  style?: StyleProp<ViewStyle>;
}

/**
 * Renders the REPLOOP infinity mark across web and native mobile.
 * When bundling natively with Metro (iOS/Android), swap `source` to
 * `require('../../assets/reploop-logo.jpeg')`.
 */
export function BrandLogo({
  size,
  variant = 'hero',
  style,
}: BrandLogoProps) {
  if (variant === 'inline') {
    const height = Math.round(size * 0.62);
    return (
      <View
        style={[
          styles.inlineWrap,
          { width: size, height },
          style,
        ]}
        accessibilityLabel="REPLOOP logo"
      >
        <Image
          source={{ uri: BRAND_LOGO_URI }}
          resizeMode="cover"
          style={[
            styles.imageBase,
            styles.inlineImage,
            { width: size, height: size },
          ]}
        />
      </View>
    );
  }

  if (variant === 'watermark') {
    return (
      <View
        pointerEvents="none"
        aria-hidden={true}
        style={[
          styles.watermarkWrap,
          style,
        ]}
      >
        <Image
          source={{ uri: BRAND_LOGO_URI }}
          resizeMode="contain"
          style={[
            styles.imageBase,
            styles.watermarkImage,
            { width: size, height: size },
          ]}
        />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.heroWrap,
        { width: size, height: size },
        style,
      ]}
      accessibilityLabel="REPLOOP logo"
    >
      <Image
        source={{ uri: BRAND_LOGO_URI }}
        resizeMode="contain"
        style={[
          styles.imageBase,
          styles.heroImage,
          { width: size, height: size },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  imageBase: {
    ...Platform.select({
      web: {
        mixBlendMode: 'screen',
      },
      default: {},
    }),
  },
  inlineWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  inlineImage: {
    opacity: 0.92,
  },
  heroWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroImage: {
    opacity: 0.96,
  },
  watermarkWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  watermarkImage: {
    opacity: 0.055,
  },
});
