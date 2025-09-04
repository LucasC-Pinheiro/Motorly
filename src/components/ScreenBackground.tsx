import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '@/styles/theme';

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  baseColors?: string[];
};

export default function ScreenBackground({ children, style, baseColors }: Props) {
  const bg = baseColors ?? [Colors.primaryDark, Colors.primary];

  return (
    <LinearGradient colors={bg as any} start={[0, 0]} end={[1, 1]} style={[{ flex: 1 }, style]}>
      <LinearGradient
        colors={[Colors.overlayStart, Colors.overlayEnd] as any}
        style={{ flex: 1 }}
      >
        {children}
      </LinearGradient>
    </LinearGradient>
  );
}
