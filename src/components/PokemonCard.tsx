import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { PokemonDetail } from "../types/pokemon";
import { FavoriteButton } from "./FavoriteButton";
import { TypeBadge } from "./TypeBadge";

interface Props {
  pokemon: PokemonDetail;
}

export const PokemonCard: React.FC<Props> = ({ pokemon }) => {
  const imageUrl = pokemon.sprites.other["official-artwork"].front_default;
  const name = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/pokemon/[id]",
          params: { id: pokemon.name },
        })
      }
      activeOpacity={0.7}
    >
      <Image source={{ uri: imageUrl }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>
          #{pokemon.id} {name}
        </Text>
        <View style={styles.types}>
          {pokemon.types.map((t) => (
            <TypeBadge key={t.slot} type={t.type.name} />
          ))}
        </View>
      </View>
      <FavoriteButton pokemonName={pokemon.name} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#f9f9f9",
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    elevation: 2,
  },
  image: {
    width: 70,
    height: 70,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  types: {
    flexDirection: "row",
  },
});
