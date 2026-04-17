import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { useFavoriteStore } from '../store/favoriteStore';

interface Props {
  pokemonName: string;
  size?: number;
}

export const FavoriteButton: React.FC<Props> = ({ pokemonName, size = 28 }) => {
  const { isFavorite, toggleFavorite } = useFavoriteStore();
  const favorited = isFavorite(pokemonName);

  return (
    <TouchableOpacity onPress={() => toggleFavorite(pokemonName)} style={styles.button}>
      <Icon
        name={favorited ? 'favorite' : 'favorite-border'}
        size={size}
        color={favorited ? '#e91e63' : '#888'}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 8,
  },
});