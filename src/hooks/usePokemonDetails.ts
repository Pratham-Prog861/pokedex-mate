import { useEffect, useState } from 'react';
import { fetchPokemonByNameOrId } from '../services/pokemonApi';
import { PokemonDetail } from '../types/pokemon';

export function usePokemonDetails(id: string | number) {
  const [data, setData] = useState<PokemonDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    fetchPokemonByNameOrId(id)
      .then((res) => {
        if (isMounted) setData(res);
      })
      .catch((err) => {
        if (isMounted) setError(err.message);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [id]);

  return { data, isLoading, error };
}