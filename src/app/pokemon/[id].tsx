import React from 'react';
import { View, Text, Image, ActivityIndicator, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { usePokemonDetails } from '@/hooks/usePokemonDetails';
import { getTypeColor } from '@/utils/colors';
import { TypeBadge } from '@/components/TypeBadge';
import { FavoriteButton } from '@/components/FavoriteButton';
import { PokemonType } from '@/types/pokemon';

const { width } = Dimensions.get('window');

export default function PokemonDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: pokemon, isLoading, error } = usePokemonDetails(id);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error || !pokemon) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Pokémon not found!</Text>
      </View>
    );
  }

  const dominantType = pokemon.types[0].type.name as PokemonType;
  const backgroundColor = getTypeColor(dominantType);
  const imageUrl = pokemon.sprites.other['official-artwork'].front_default;

  return (
    <ScrollView style={[styles.container, { backgroundColor }]}>
      <View style={styles.header}>
        <FavoriteButton pokemonName={pokemon.name} size={32} />
      </View>
      <View style={styles.imageContainer}>
        <Image source={{ uri: imageUrl }} style={styles.image} />
      </View>
      <View style={styles.detailsCard}>
        <Text style={styles.name}>#{pokemon.id} {pokemon.name.toUpperCase()}</Text>
        <View style={styles.types}>
          {pokemon.types.map(t => (
            <TypeBadge key={t.slot} type={t.type.name} />
          ))}
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Height</Text>
          <Text style={styles.value}>{pokemon.height / 10} m</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Weight</Text>
          <Text style={styles.value}>{pokemon.weight / 10} kg</Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Abilities</Text>
          {pokemon.abilities.map(a => (
            <Text key={a.ability.name} style={styles.ability}>
              • {a.ability.name.toUpperCase()}
            </Text>
          ))}
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Base Stats</Text>
          {pokemon.stats.map(s => (
            <View key={s.stat.name} style={styles.statRow}>
              <Text style={styles.statName}>{s.stat.name.toUpperCase()}</Text>
              <Text style={styles.statValue}>{s.base_stat}</Text>
              <View style={styles.statBar}>
                <View style={[styles.statFill, { width: `${(s.base_stat / 255) * 100}%`, backgroundColor }]} />
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: 'red',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 16,
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  image: {
    width: width * 0.6,
    height: width * 0.6,
    resizeMode: 'contain',
  },
  detailsCard: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
    marginTop: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  types: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
  },
  value: {
    fontSize: 16,
    fontWeight: '500',
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  ability: {
    fontSize: 16,
    marginVertical: 2,
    color: '#333',
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  statName: {
    width: 80,
    fontSize: 14,
    fontWeight: '600',
  },
  statValue: {
    width: 40,
    textAlign: 'right',
    fontWeight: 'bold',
  },
  statBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginLeft: 12,
    overflow: 'hidden',
  },
  statFill: {
    height: 8,
    borderRadius: 4,
  },
});