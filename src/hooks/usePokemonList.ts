import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchPokemonList } from '../services/pokemonApi';
import { PokemonListItem } from '../types/pokemon';

export function usePokemonList(limit = 50) {
  const [pokemonList, setPokemonList] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const isMountedRef = useRef(true);
  const loadingRef = useRef(false);
  const offsetRef = useRef(0);
  const hasMoreRef = useRef(true);

  const loadMore = useCallback(async () => {
    if (loadingRef.current || !hasMoreRef.current) return;

    loadingRef.current = true;
    setLoading(true);
    setError(null);

    try {
      const data = await fetchPokemonList(limit, offsetRef.current);

      if (!isMountedRef.current) {
        return;
      }

      setPokemonList(prev => [...prev, ...data.results]);
      offsetRef.current += limit;
      hasMoreRef.current = data.results.length === limit;
      setOffset(offsetRef.current);
      setHasMore(hasMoreRef.current);
    } catch (err: any) {
      if (isMountedRef.current) {
        setError(err.message ?? 'Failed to fetch Pokemon list');
      }
    } finally {
      loadingRef.current = false;

      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }, [limit]);

  useEffect(() => {
    isMountedRef.current = true;
    loadMore();

    return () => {
      isMountedRef.current = false;
    };
  }, [loadMore]);

  return { pokemonList, loading, error, loadMore, hasMore };
}
