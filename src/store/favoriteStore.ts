import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface FavoriteStore {
  favorites: string[]; // store pokemon names
  addFavorite: (name: string) => void;
  removeFavorite: (name: string) => void;
  toggleFavorite: (name: string) => void;
  isFavorite: (name: string) => boolean;
}

export const useFavoriteStore = create<FavoriteStore>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (name) =>
        set((state) => ({ favorites: [...state.favorites, name] })),
      removeFavorite: (name) =>
        set((state) => ({ favorites: state.favorites.filter((n) => n !== name) })),
      toggleFavorite: (name) => {
        const isFav = get().favorites.includes(name);
        if (isFav) {
          set({ favorites: get().favorites.filter((n) => n !== name) });
        } else {
          set({ favorites: [...get().favorites, name] });
        }
      },
      isFavorite: (name) => get().favorites.includes(name),
    }),
    {
      name: 'pokemon-favorites',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);