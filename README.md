# Pokedex Mate

Pokedex Mate is a React Native + Expo Router app to browse Pokemon, search quickly, open detailed stats pages, and save favorites locally.

Repository: https://github.com/Pratham-Prog861/pokedex-mate

## Features

- Fast infinite scrolling Pokemon list
- Search with debounce for smoother typing
- Pokemon detail screen with:
- Type badges
- Height and weight
- Abilities
- Base stats with progress bars
- Favorite/unfavorite Pokemon
- Persisted favorites using AsyncStorage + Zustand
- Hidden tab bar on the Pokemon detail page

## Tech Stack

- Expo SDK 55
- React Native 0.83
- Expo Router (file-based routing)
- TypeScript
- Zustand (state management)
- AsyncStorage (persistent storage)

## Project Structure

Main folders used in this project:

- src/app: route screens
- src/components: reusable UI components
- src/hooks: custom hooks for data and utilities
- src/services: API layer for PokeAPI
- src/store: Zustand store
- src/types: shared TypeScript types
- src/utils: utility helpers

Key routes:

- src/app/index.tsx: Home list + search
- src/app/favourite.tsx: Favorites list
- src/app/pokemon/[id].tsx: Pokemon details

## Getting Started

### 1. Install dependencies

Using Bun (recommended for this repo):

```bash
bun install
```

Or using npm:

```bash
npm install
```

### 2. Run the app

Start dev server:

```bash
bun run start
```

Run for specific platforms:

```bash
bun run android
bun run ios
bun run web
```

If Metro cache causes stale behavior, run:

```bash
bunx expo start -c
```

## Scripts

- start: expo start --tunnel
- android: expo start --android
- ios: expo start --ios
- web: expo start --web
- lint: expo lint

## Data Source

This app uses PokeAPI:

- https://pokeapi.co/api/v2/pokemon

## Notes

- Tabs are shown for Home and Favorites.
- Tabs are hidden on Pokemon details route.
- Favorites are stored locally on device.
