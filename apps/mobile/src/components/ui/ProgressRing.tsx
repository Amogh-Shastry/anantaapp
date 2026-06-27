import React from 'react';
import { View } from 'react-native';
import { Canvas, Circle, Path, Skia } from '@shopify/react-native-skia';
import { palette } from '../../theme/tokens';
import { Typography } from './Typography';

interface ProgressRingProps {
  /** 0..1 */
  progress: number;
  size?: number;
  stroke?: number;
  label?: string;
}

/**
 * Thin circular progress ring in soft gold (design system: "avoid chunky
 * bars"). Rendered with Skia for crisp arcs on every platform.
 */
export function ProgressRing({ progress, size = 120, stroke = 6, label }: ProgressRingProps) {
  const r = (size - stroke) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const clamped = Math.max(0, Math.min(1, progress));

  const path = Skia.Path.Make();
  path.addCircle(cx, cy, r);

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Canvas style={{ width: size, height: size, position: 'absolute' }}>
        <Circle cx={cx} cy={cy} r={r} style="stroke" strokeWidth={stroke} color="rgba(255,255,255,0.08)" />
        <Path
          path={path}
          style="stroke"
          strokeWidth={stroke}
          strokeCap="round"
          color={palette.gold}
          start={0}
          end={clamped}
        />
      </Canvas>
      {label ? (
        <Typography variant="title" className="text-on-night">
          {label}
        </Typography>
      ) : null}
    </View>
  );
}
