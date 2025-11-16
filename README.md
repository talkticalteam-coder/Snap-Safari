# Snap Safari 📸🦁

A gamified wildlife identification app that transforms real-world nature encounters into a collectible card game. Photograph mammals, birds, and reptiles in the wild, let AI identify the species, and collect beautiful cards with fun facts and rarity scores.

## Features

### MVP Features
- **User Authentication** - Email/password and social login via Supabase Auth
- **Offline Photo Capture** - Take photos without internet, process when online
- **AI Species Identification** - OpenAI Vision API identifies exact species
- **Species Card Collection** - Collectible cards with rarity tiers, fun facts, and stats
- **Rarity System** - Common, Uncommon, Rare, Epic, and Legendary tiers
- **User Profile** - View collection stats and achievements

### Planned Features (Post-MVP)
- Regional bonus badges
- Collection challenges
- Social sharing
- Achievement system

## Tech Stack

- **Frontend**: React Native with TypeScript
- **Backend/Database**: Supabase (Auth, PostgreSQL, Storage)
- **AI**: OpenAI Vision API (GPT-4o)
- **Navigation**: React Navigation
- **State Management**: React Context + Hooks
- **Styling**: Custom theme system

## Project Structure

```
snap-safari/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── ui/          # Basic UI elements (Button, Input, etc.)
│   │   └── cards/       # Species card components
│   ├── context/         # React Context providers
│   ├── navigation/      # Navigation configuration
│   ├── screens/         # Screen components
│   │   ├── auth/       # Authentication screens
│   │   ├── camera/     # Camera and photo processing
│   │   ├── collection/ # Collection and card detail
│   │   └── profile/    # Profile and settings
│   ├── services/        # API and service layers
│   │   └── api/        # API service modules
│   ├── theme/           # Design tokens and styling
│   ├── types/           # TypeScript type definitions
│   └── utils/           # Utility functions
├── App.tsx              # Root component
├── index.js            # Entry point
└── package.json        # Dependencies
```

## Getting Started

### Prerequisites

- Node.js >= 16
- npm or yarn
- React Native development environment
  - For iOS: Xcode (macOS only)
  - For Android: Android Studio
- Supabase account
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd snap-safari
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your credentials:
   - `SUPABASE_URL` - Your Supabase project URL
   - `SUPABASE_ANON_KEY` - Your Supabase anonymous key
   - `OPENAI_API_KEY` - Your OpenAI API key

4. **iOS setup** (macOS only)
   ```bash
   cd ios
   pod install
   cd ..
   ```

5. **Run the app**

   For iOS:
   ```bash
   npm run ios
   ```

   For Android:
   ```bash
   npm run android
   ```

## Supabase Setup

### Database Schema

Create the following tables in your Supabase project:

```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT NOT NULL,
  display_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Species table
CREATE TABLE species (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scientific_name TEXT NOT NULL,
  common_name TEXT NOT NULL,
  category TEXT NOT NULL, -- MAMMAL, BIRD, REPTILE
  rarity TEXT NOT NULL,   -- COMMON, UNCOMMON, RARE, EPIC, LEGENDARY
  danger_score INTEGER NOT NULL,
  habitat TEXT,
  fun_fact TEXT,
  description TEXT,
  image_url TEXT,
  geographic_range TEXT[],
  conservation_status TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Species Cards table
CREATE TABLE species_cards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id),
  species_id UUID NOT NULL REFERENCES species(id),
  captured_at TIMESTAMP NOT NULL,
  location JSONB,
  user_photo_url TEXT,
  is_out_of_range BOOLEAN DEFAULT FALSE,
  confidence_score FLOAT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Storage Buckets

Create the following storage buckets:
- `user-photos` - For user-captured wildlife photos
- `species-images` - For standard reference species images

## Development

### Running Tests
```bash
npm test
```

### Type Checking
```bash
npm run type-check
```

### Linting
```bash
npm run lint
```

## Design Philosophy

### Card Game Aesthetics
- Rarity-based color gradients
- Glowing borders and effects
- Collectible card layout
- Achievement-style reveals

### Offline-First
- Photo capture works offline
- Queue system for processing
- Automatic sync when online

### Wildlife Focus
- Mammals, birds, and reptiles only (MVP)
- Real-world rarity based on encounter probability
- Educational content (fun facts, conservation status)

## API Costs

- OpenAI Vision API: ~$0.01-0.03 per identification
- Supabase: Free tier suitable for MVP/portfolio
- Consider implementing rate limiting for production

## Contributing

This is a portfolio project. If you'd like to suggest improvements, please open an issue or PR.

## License

MIT License - see LICENSE file for details

## Acknowledgments

- OpenAI for Vision API
- Supabase for backend infrastructure
- React Native community for excellent tooling
