# Snap Safari - Setup Guide

This guide will help you get Snap Safari running on your local development environment.

## Prerequisites

Before you begin, ensure you have the following installed:

### Required Software
- **Node.js** (v16 or higher)
  ```bash
  node --version  # Should be >= 16
  ```

- **npm** or **yarn**
  ```bash
  npm --version
  # or
  yarn --version
  ```

- **React Native CLI**
  ```bash
  npm install -g react-native-cli
  ```

### Platform-Specific Requirements

#### iOS Development (macOS only)
- **Xcode** (latest version from App Store)
- **CocoaPods**
  ```bash
  sudo gem install cocoapods
  ```
- **iOS Simulator** (comes with Xcode)

#### Android Development
- **Android Studio** (latest version)
- **Android SDK** (API level 31 or higher)
- **Java Development Kit** (JDK 11 or higher)
- Configure ANDROID_HOME environment variable:
  ```bash
  export ANDROID_HOME=$HOME/Library/Android/sdk  # macOS
  export ANDROID_HOME=$HOME/Android/Sdk          # Linux
  ```

### External Services

You'll need accounts and API keys for:

1. **Supabase** (https://supabase.com)
   - Create a new project
   - Get your project URL and anon key

2. **OpenAI** (https://platform.openai.com)
   - Create an account
   - Generate an API key
   - Ensure you have GPT-4o access

## Installation Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd snap-safari
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

This will install all required packages including:
- React Native core
- Navigation libraries
- Supabase client
- Camera and location libraries
- UI libraries

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your credentials:

```env
# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here

# OpenAI Configuration
OPENAI_API_KEY=sk-your-api-key-here

# App Configuration
APP_ENV=development
```

### 4. Set Up Supabase

#### Create Database Tables

Run these SQL commands in your Supabase SQL editor:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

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
  category TEXT NOT NULL CHECK (category IN ('MAMMAL', 'BIRD', 'REPTILE')),
  rarity TEXT NOT NULL CHECK (rarity IN ('COMMON', 'UNCOMMON', 'RARE', 'EPIC', 'LEGENDARY')),
  danger_score INTEGER NOT NULL CHECK (danger_score >= 1 AND danger_score <= 10),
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
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  species_id UUID NOT NULL REFERENCES species(id),
  captured_at TIMESTAMP NOT NULL,
  location JSONB,
  user_photo_url TEXT,
  is_out_of_range BOOLEAN DEFAULT FALSE,
  confidence_score FLOAT CHECK (confidence_score >= 0 AND confidence_score <= 1),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_species_cards_user_id ON species_cards(user_id);
CREATE INDEX idx_species_cards_species_id ON species_cards(species_id);
CREATE INDEX idx_species_common_name ON species(common_name);
CREATE INDEX idx_species_category ON species(category);
CREATE INDEX idx_species_rarity ON species(rarity);
```

#### Configure Storage Buckets

1. Go to Storage in your Supabase dashboard
2. Create two buckets:
   - `user-photos` (private)
   - `species-images` (public)

3. Set up policies for `user-photos`:
   ```sql
   -- Allow authenticated users to upload their own photos
   CREATE POLICY "Users can upload photos"
   ON storage.objects FOR INSERT
   TO authenticated
   WITH CHECK (bucket_id = 'user-photos');

   -- Allow users to read their own photos
   CREATE POLICY "Users can read own photos"
   ON storage.objects FOR SELECT
   TO authenticated
   USING (bucket_id = 'user-photos' AND auth.uid()::text = (storage.foldername(name))[1]);
   ```

#### Seed Sample Species Data (Optional)

```sql
INSERT INTO species (scientific_name, common_name, category, rarity, danger_score, habitat, fun_fact, description) VALUES
('Panthera leo', 'Lion', 'MAMMAL', 'RARE', 8, 'Grasslands and savannas', 'Lions are the only cats that live in groups called prides', 'Large carnivorous feline found primarily in sub-Saharan Africa'),
('Haliaeetus leucocephalus', 'Bald Eagle', 'BIRD', 'UNCOMMON', 3, 'Near large bodies of water', 'The bald eagle was removed from the endangered species list in 2007', 'Large bird of prey found in North America'),
('Crocodylus niloticus', 'Nile Crocodile', 'REPTILE', 'RARE', 10, 'Rivers and wetlands', 'Nile crocodiles can hold their breath underwater for up to 2 hours', 'Large crocodilian native to freshwater habitats in Africa');
```

### 5. iOS Setup (macOS only)

```bash
cd ios
pod install
cd ..
```

This installs all iOS dependencies via CocoaPods.

### 6. Android Setup

1. Open Android Studio
2. Open the `android` folder as a project
3. Let Gradle sync complete
4. Create a virtual device (AVD) if you don't have one

### 7. Configure Permissions

#### iOS (ios/SnapSafari/Info.plist)

Add these permissions to your Info.plist:

```xml
<key>NSCameraUsageDescription</key>
<string>Snap Safari needs camera access to photograph wildlife</string>
<key>NSLocationWhenInUseUsageDescription</key>
<string>Snap Safari uses your location to identify species in your area</string>
<key>NSPhotoLibraryUsageDescription</key>
<string>Snap Safari needs access to save wildlife photos</string>
```

#### Android (android/app/src/main/AndroidManifest.xml)

Permissions are already configured in the manifest, but verify these are present:

```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.INTERNET" />
```

## Running the App

### Start Metro Bundler

In one terminal:

```bash
npm start
# or
yarn start
```

### Run on iOS

In another terminal:

```bash
npm run ios
# or specify a device
npm run ios -- --simulator="iPhone 14 Pro"
```

### Run on Android

Make sure you have:
- An Android emulator running, OR
- A physical device connected via USB with USB debugging enabled

Then run:

```bash
npm run android
```

## Troubleshooting

### Common Issues

#### Metro Bundler Issues

```bash
# Clear cache and restart
npm start -- --reset-cache
```

#### iOS Build Failures

```bash
# Clean and rebuild
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
npm run ios
```

#### Android Build Failures

```bash
# Clean Gradle
cd android
./gradlew clean
cd ..
npm run android
```

#### TypeScript Errors

```bash
# Type check
npm run type-check

# If errors persist, try:
rm -rf node_modules
npm install
```

#### Camera Not Working

- Make sure you've granted camera permissions
- Check that you're running on a physical device or simulator with camera support
- Verify Info.plist (iOS) or AndroidManifest.xml (Android) has correct permissions

### Development Tips

1. **Enable Fast Refresh**: Shake the device and enable "Fast Refresh" for instant updates

2. **Debug Menu**:
   - iOS: Cmd + D in simulator
   - Android: Cmd + M (macOS) or Ctrl + M (Windows/Linux)

3. **React DevTools**: Install browser extension for React DevTools

4. **Network Debugging**: Use Flipper or React Native Debugger

## Testing

### Run Tests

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

## Building for Production

### iOS

1. Open `ios/SnapSafari.xcworkspace` in Xcode
2. Select "Any iOS Device" as target
3. Product > Archive
4. Follow Xcode organizer to distribute to App Store

### Android

```bash
cd android
./gradlew assembleRelease
```

The APK will be at: `android/app/build/outputs/apk/release/app-release.apk`

## Next Steps

Once the app is running:

1. **Create an account** using the signup screen
2. **Grant permissions** when prompted (camera, location)
3. **Test camera** by photographing an object (animals work best!)
4. **View collection** to see your captured cards
5. **Explore profile** to see stats and settings

## Additional Resources

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Supabase Documentation](https://supabase.com/docs)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [React Navigation Documentation](https://reactnavigation.org/docs/getting-started)

## Getting Help

If you encounter issues:

1. Check the troubleshooting section above
2. Review error messages carefully
3. Check GitHub Issues for similar problems
4. Consult the documentation for specific libraries
5. Ask in React Native community forums

## Development Environment Variables

For local development, you can modify these in `.env`:

- `APP_ENV=development` - Enables development mode
- Add any additional configuration as needed

## License

MIT License - See LICENSE file for details
