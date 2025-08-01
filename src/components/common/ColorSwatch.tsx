// src/components/common/ColorSwatch.tsx
import React from "react";
import { View, StyleSheet } from "react-native";

interface ColorSwatchProps {
  color: string;
  size?: "small" | "medium" | "large";
  style?: any;
}

export const ColorSwatch: React.FC<ColorSwatchProps> = ({
  color,
  size = "medium",
  style,
}) => {
  const sizeStyles = {
    small: styles.small,
    medium: styles.medium,
    large: styles.large,
  };

  return (
    <View
      style={[
        styles.colorSwatch,
        sizeStyles[size],
        { backgroundColor: color },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  colorSwatch: {
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  small: {
    width: 20,
    height: 20,
    borderRadius: 4,
  },
  medium: {
    width: 30,
    height: 30,
    borderRadius: 6,
  },
  large: {
    width: 70,
    height: 32,
    borderRadius: 6,
  },
});
