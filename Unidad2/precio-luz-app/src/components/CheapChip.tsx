import { Colors, FontSize, Radius } from '@/constants/theme';
import { IHourPrice } from '@/data/prices';
import { Color } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

interface CheapChipProps {
  label: string;
  active: boolean;
  onPress: () => void;
}

export default function CheapChip({ label, active, onPress }: CheapChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, active ? styles.chipActive : styles.chipInactive]}
    >
      <Text style={[styles.text, active ? styles.textActive : styles.textInactive]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: Radius.pill,
    borderWidth: 1,
  },
  chipActive: {
    backgroundColor: Colors.dark,
  },
  chipInactive: {
    backgroundColor: Colors.chip,
  },
  text: {
    fontSize: FontSize.sm,
    fontWeight: '600',
  },
  textActive: {
    color: Colors.white
  },
  textInactive: {
    color: Colors.dark
  },
});