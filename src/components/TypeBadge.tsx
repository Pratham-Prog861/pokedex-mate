import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PokemonType } from '../types/pokemon';
import { getTypeColor } from '../utils/colors';

interface Props {
  type: PokemonType;
}

export const TypeBadge: React.FC<Props> = ({ type }) => {
  return (
    <View style={[styles.badge, { backgroundColor: getTypeColor(type) }]}>
      <Text style={styles.text}>{type.toUpperCase()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginRight: 8,
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  text: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
});