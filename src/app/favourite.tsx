import React, { useEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { useFavoriteStore } from '@/store/favoriteStore';
import { fetchPokemonByNameOrId } from '@/services/pokemonApi';
import { PokemonCard } from '@/components/PokemonCard';
import { PokemonDetail } from '@/types/pokemon';

export default function FavoritesScreen() {
  const { favorites } = useFavoriteStore();
  const [favoritePokemon, setFavoritePokemon] = useState<PokemonDetail[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFavorites() {
      setLoading(true);
      const promises = favorites.map(name => fetchPokemonByNameOrId(name));
      const results = await Promise.all(promises);
      setFavoritePokemon(results);
      setLoading(false);
    }
    loadFavorites();
  }, [favorites]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (favoritePokemon.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>No favorites yet. ❤️</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={favoritePokemon}
      renderItem={({ item }) => <PokemonCard pokemon={item} />}
      keyExtractor={(item) => item.name}
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#888',
  },
  list: {
    paddingVertical: 8,
  },
});