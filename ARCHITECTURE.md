# Snap Safari - Frontend Architecture

## Overview

This document describes the architecture and design decisions for the Snap Safari mobile app frontend.

## Architecture Patterns

### Component Architecture
- **Atomic Design**: UI components organized from basic atoms (Button, Input) to complex organisms (SpeciesCard, screens)
- **Separation of Concerns**: Clear separation between UI, business logic, and data access
- **Composition over Inheritance**: Prefer composition and hooks over class-based inheritance

### State Management
- **Context API**: Used for global state (Auth, Collection, Offline)
- **Local State**: useState for component-specific state
- **No Redux**: Intentionally avoiding Redux to keep architecture simple and maintainable

### Navigation
- **React Navigation v6**: Native stack and tab navigators
- **Type-Safe Navigation**: Strong typing for all routes and parameters
- **Nested Navigators**: Auth stack, Main tabs with nested stacks

## Project Structure

### `/src/components`
Reusable UI components organized by category:

- **`/ui`**: Basic UI elements (Button, Input, Badge, EmptyState)
- **`/cards`**: Species card components (SpeciesCard, SpeciesCardLarge)

All components are:
- Fully typed with TypeScript
- Styled using StyleSheet.create
- Following the theme system
- Documented with JSDoc comments

### `/src/context`
React Context providers for global state:

- **AuthContext**: User authentication state and methods
- **CollectionContext**: User's species collection
- **OfflineContext**: Network status and offline queue

Contexts provide:
- State values
- Actions/methods to modify state
- Custom hooks (useAuth, useCollection, useOffline)

### `/src/navigation`
Navigation configuration:

- **AuthNavigator**: Stack navigator for auth flow (Welcome, Login, Signup)
- **MainNavigator**: Bottom tab navigator for main app
- **CollectionStack**: Collection and card detail screens
- **CameraStack**: Camera, processing, and card reveal flow
- **ProfileStack**: Profile, settings, and achievements

### `/src/screens`
Screen components organized by feature:

- **`/auth`**: Authentication screens
- **`/camera`**: Photo capture and processing
- **`/collection`**: Collection grid and card details
- **`/profile`**: User profile and settings

Screen responsibilities:
- Layout and UI composition
- Navigation logic
- Connecting to context/state
- User interactions

### `/src/services`
Service layer for external dependencies:

- **`/api`**: API service modules (AuthService, SpeciesService, CollectionService)
- **supabase.ts**: Supabase client configuration
- **storage.service.ts**: AsyncStorage operations
- **location.service.ts**: GPS and location services

Services provide:
- Clean API abstractions
- Error handling
- Type-safe interfaces
- No direct dependency on React

### `/src/theme`
Design system and styling:

- **colors.ts**: Color palette with rarity and category colors
- **spacing.ts**: Spacing scale and layout constants
- **typography.ts**: Font sizes, weights, and text styles
- **shadows.ts**: Shadow styles for depth

Benefits:
- Consistent visual design
- Easy theming
- Type-safe style access
- Single source of truth

### `/src/types`
TypeScript type definitions:

- **species.ts**: Species, cards, and rarity types
- **user.ts**: User and authentication types
- **navigation.ts**: Navigation parameter types
- **offline.ts**: Offline queue types
- **api.ts**: API request/response types

## Key Design Decisions

### TypeScript Everywhere
- All code is TypeScript for type safety
- Strict mode enabled
- Path aliases (@components, @services, etc.)
- Helps Cursor AI with better code generation

### Offline-First Approach
1. Photos captured locally
2. Queued in AsyncStorage
3. Processed when connectivity returns
4. Network status displayed to user

### AI Integration
- OpenAI Vision API for species identification
- Confidence thresholds for user confirmation
- Location context in prompts for better accuracy
- Cost-conscious (cached results, rate limiting ready)

### Card Game Aesthetics
- Rarity-based color gradients
- Animated card reveals
- Collection stats and achievements
- Trading card layout and styling

### Accessibility
- Semantic HTML/RN components
- Proper color contrast
- Touch target sizes
- Screen reader support (ready for enhancement)

## Data Flow

### Authentication Flow
1. User enters credentials
2. AuthContext.signIn() called
3. AuthService.signIn() hits Supabase
4. User state updated in context
5. Navigation switches to MainNavigator
6. All auth state listeners notified

### Photo Capture Flow
1. Camera captures photo with location
2. If online: Process immediately
3. If offline: Add to queue
4. Processing: Convert to base64, call OpenAI API
5. AI returns identification with confidence
6. If low confidence: Show confirmation screen
7. If confirmed: Add to collection
8. Show card reveal animation

### Collection Management
1. Collection loaded on auth
2. Cards stored in Supabase
3. Cached locally for offline access
4. Stats calculated from collection
5. Real-time updates on new captures

## Performance Considerations

### Optimizations
- FlatList for efficient list rendering
- Image caching with react-native-fast-image (TODO)
- Memoization for expensive calculations
- Lazy loading for screens
- Optimistic UI updates

### Bundle Size
- Code splitting ready (not yet implemented)
- Tree shaking enabled
- Minimal dependencies
- No heavy libraries

## Testing Strategy

### Unit Tests (TODO)
- Service layer functions
- Utility functions
- Custom hooks
- Context reducers

### Integration Tests (TODO)
- Screen interactions
- Navigation flows
- API integration
- Offline queue processing

### E2E Tests (TODO)
- Critical user flows
- Camera capture
- Card collection
- Authentication

## Future Enhancements

### Planned Features
- Achievement system
- Social sharing
- Collection challenges
- Regional bonuses
- Species search
- Filters and sorting

### Technical Improvements
- Image optimization
- Caching strategy
- Performance monitoring
- Error tracking (Sentry)
- Analytics (Mixpanel/Amplitude)
- Push notifications
- Deep linking

### Code Quality
- Add comprehensive tests
- Implement CI/CD
- Code coverage reporting
- Performance profiling
- Accessibility audit

## Development Workflow

### Best Practices
1. **Atomic Commits**: Small, focused commits
2. **Branch Strategy**: Feature branches from main
3. **Code Review**: PR review before merge
4. **Type Safety**: No `any` types without justification
5. **Documentation**: JSDoc for complex functions
6. **Styling**: Follow theme system

### Cursor AI Optimization
This codebase is optimized for Cursor AI:
- Clear file organization
- Explicit typing
- Well-commented code
- Consistent patterns
- Separated concerns

Cursor can effectively:
- Generate new components
- Implement features
- Refactor code
- Fix bugs
- Add tests

## Conclusion

This architecture balances:
- **Simplicity**: Easy to understand and maintain
- **Scalability**: Ready for new features
- **Type Safety**: Catches errors early
- **Developer Experience**: Pleasant to work with
- **AI Assistance**: Optimized for Cursor AI

The modular structure and clear separation of concerns make it easy to add features, refactor, and maintain the codebase as the app grows.
