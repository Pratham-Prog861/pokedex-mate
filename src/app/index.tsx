import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { PokemonCard } from "../components/PokemonCard";
import { SearchBar } from "../components/SearchBar";
import { useDebounce } from "../hooks/useDebounce";
import { usePokemonList } from "../hooks/usePokemonList";
import { fetchPokemonByNameOrId } from "../services/pokemonApi";
import { PokemonDetail, PokemonListItem } from "../types/pokemon";

interface PokemonWithDetails extends PokemonListItem {
  details?: PokemonDetail;
}

export default function HomeScreen() {
  const {
    pokemonList,
    loading: listLoading,
    error,
    loadMore,
    hasMore,
  } = usePokemonList(30);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 300);
  const [detailsByName, setDetailsByName] = useState<
    Record<string, PokemonDetail>
  >({});
  const detailsByNameRef = useRef<Record<string, PokemonDetail>>({});
  const fetchedNames = useRef<Set<string>>(new Set());
  const activeRequestRef = useRef(0);

  useEffect(() => {
    if (listLoading || pokemonList.length === 0) return;

    const toFetch = pokemonList.filter(
      (pokemon) =>
        !detailsByNameRef.current[pokemon.name] &&
        !fetchedNames.current.has(pokemon.name),
    );

    if (toFetch.length === 0) return;

    const requestId = ++activeRequestRef.current;
    const CHUNK_SIZE = 12;

    const fetchDetails = async () => {
      for (let i = 0; i < toFetch.length; i += CHUNK_SIZE) {
        const chunk = toFetch.slice(i, i + CHUNK_SIZE);
        chunk.forEach((pokemon) => fetchedNames.current.add(pokemon.name));

        const results = await Promise.all(
          chunk.map(async (pokemon) => {
            try {
              const details = await fetchPokemonByNameOrId(pokemon.name);
              return { name: pokemon.name, details };
            } catch {
              return { name: pokemon.name, details: null };
            }
          }),
        );

        if (activeRequestRef.current !== requestId) {
          return;
        }

        setDetailsByName((prev) => {
          const next = { ...prev };
          results.forEach(({ name, details }) => {
            if (details) {
              next[name] = details;
            } else {
              fetchedNames.current.delete(name);
            }
          });
          detailsByNameRef.current = next;
          return next;
        });
      }
    };

    fetchDetails();
  }, [listLoading, pokemonList]);

  const pokemonData = useMemo<PokemonWithDetails[]>(() => {
    return pokemonList.map((pokemon) => ({
      ...pokemon,
      details: detailsByName[pokemon.name],
    }));
  }, [pokemonList, detailsByName]);

  const filteredPokemon = useMemo(() => {
    if (!debouncedSearch) return pokemonData;
    return pokemonData.filter((p) =>
      p.name.toLowerCase().includes(debouncedSearch.toLowerCase()),
    );
  }, [pokemonData, debouncedSearch]);

  const renderItem = useCallback(({ item }: { item: PokemonWithDetails }) => {
    if (!item.details) {
      return (
        <View style={styles.placeholder}>
          <ActivityIndicator size="small" />
        </View>
      );
    }
    return <PokemonCard pokemon={item.details} />;
  }, []);

  const showLoading = listLoading && pokemonList.length === 0;

  return (
    <View style={styles.container}>
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      {showLoading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>Loading Pokemon...</Text>
        </View>
      ) : (
        <FlatList
          data={filteredPokemon}
          renderItem={renderItem}
          keyExtractor={(item) => item.name}
          onEndReached={loadMore}
          onEndReachedThreshold={0.6}
          ListFooterComponent={
            hasMore ? <ActivityIndicator style={{ margin: 20 }} /> : null
          }
          initialNumToRender={10}
          removeClippedSubviews={true}
          maxToRenderPerBatch={10}
          windowSize={5}
          getItemLayout={(_, index) => ({
            length: 110,
            offset: 110 * index,
            index,
          })}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  placeholder: {
    height: 94,
    marginHorizontal: 16,
    marginVertical: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#666",
  },
  errorText: {
    marginHorizontal: 16,
    marginTop: 12,
    color: "#b00020",
    fontSize: 14,
  },
});
