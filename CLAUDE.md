# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React Native app built with Expo SDK 54, using the new Expo Router v6 for file-based routing. The project has React Native's New Architecture enabled and uses React 19 with TypeScript in strict mode.

## Development Commands

### Starting the development server
```bash
npm start          # Start Expo development server
npm run ios        # Start on iOS simulator
npm run android    # Start on Android emulator
npm run web        # Start web version
```

### Code quality
```bash
npm run lint       # Run ESLint with expo config
```

### Project management
```bash
npm run reset-project  # Reset to blank project (moves current code to app-example/)
```

## Architecture

### File-Based Routing (Expo Router v6)
- Routes are defined in `src/app/` directory
- `src/app/_layout.tsx` is the root layout with Stack navigation and theme provider
- `src/app/(tabs)/_layout.tsx` defines the tab navigation structure
- Tab routes go in `src/app/(tabs)/`
- Modal routes use `presentation: 'modal'` in Stack.Screen options
- Typed routes are enabled via experiments in app.json

### Component Organization
- **UI Components**: `src/components/ui/` - platform-specific components like `icon-symbol.tsx` (iOS-specific variants use `.ios.tsx` suffix)
- **Themed Components**: `src/components/themed-*.tsx` - components that respond to light/dark mode (e.g., `ThemedView`, `ThemedText`)
- **Interaction Components**: `src/components/haptic-tab.tsx` uses expo-haptics for tactile feedback

### Theme System
- Theme configuration in `src/constants/theme.ts`
- Exports `Colors` object with light/dark mode variants
- Exports `Fonts` object with platform-specific font families (iOS, web, default)
- Use `useColorScheme()` hook from `src/hooks/use-color-scheme.ts` to detect system theme
- Use `useThemeColor()` hook to get theme-aware colors with optional overrides

### Platform-Specific Code
- Web-specific implementations use `.web.ts` suffix (e.g., `use-color-scheme.web.ts`)
- iOS-specific implementations use `.ios.tsx` suffix (e.g., `icon-symbol.ios.tsx`)
- React Native handles platform selection automatically

### Path Aliases
- `@/*` maps to project root (configured in tsconfig.json)
- All imports use `@/src/` prefix for source files (e.g., `@/src/components/themed-view`)

### Asset Management
- Assets moved to `src/assets/images/` directory
- Icon paths referenced in app.json point to `./src/assets/images/`
- Uses Expo Image for optimized image loading

## Important Configuration

### Expo Experiments
- **typedRoutes**: Provides type-safe routing
- **reactCompiler**: React 19 compiler enabled
- **newArchEnabled**: React Native New Architecture enabled

### Android Configuration
- Edge-to-edge display enabled
- Predictive back gesture disabled
- Adaptive icons configured with background, foreground, and monochrome variants

### iOS Configuration
- Supports both iPhone and iPad
- SF Symbols available via `IconSymbol` component

### Code Style
- EditorConfig enforces: 4-space indentation, LF line endings, UTF-8 encoding
- ESLint uses expo config (eslint-config-expo)
- TypeScript strict mode enabled

## Navigation Patterns

The app uses a Stack navigator as root with nested Tabs:
- Root Stack contains the tab navigator and modals
- `unstable_settings.anchor` set to '(tabs)' in root layout for initial route
- Tab screens defined in `(tabs)/_layout.tsx` use `HapticTab` for tactile feedback
- Modal screens require `presentation: 'modal'` option

## Key Dependencies

- **expo-router**: File-based routing system
- **react-native-reanimated**: Animation library (v4.1.1)
- **react-native-gesture-handler**: Gesture system
- **expo-symbols**: SF Symbols support (iOS)
- **expo-haptics**: Tactile feedback
- **@react-navigation/native**: Navigation primitives
