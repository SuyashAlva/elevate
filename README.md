# Elevate

Elevate is a comprehensive life improvement and personal growth app built with React Native and Expo. It serves as your daily companion for tracking habits, setting goals, monitoring tasks, and reflecting through a journal.

## Features

- 🎯 **Goal Tracking:** Set, monitor, and achieve your personal milestones.
- 🔄 **Habit Builder:** Create lasting positive habits with streak tracking.
- ✅ **Task Management:** Stay organized with daily to-dos and reminders.
- 📝 **Journaling:** Reflect on your days with a built-in markdown journal.
- 📈 **Analytics:** Gain insights into your life progress through visual data.
- 🤖 **AI Coach:** Get personalized motivation and feedback.

## Tech Stack

- **Framework:** [Expo](https://expo.dev/) (SDK 55) & React Native
- **Routing:** Expo Router (File-based navigation)
- **State Management:** Zustand
- **Animations:** React Native Reanimated
- **Storage:** React Native MMKV / Async Storage
- **UI Components:** Custom components inspired by modern design trends (Glassmorphism, dark mode)

## Getting Started

### Prerequisites

- Node.js (v18 or newer recommended)
- [Expo Go](https://expo.dev/client) app installed on your iOS or Android device (must be updated to support SDK 55).
- npm, yarn, or pnpm

### Installation

1. Clone the repository and navigate to the project folder:
   ```bash
   git clone <YOUR_REPO_URL>
   cd elevate
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open the Expo Go app on your phone and scan the QR code generated in the terminal.

## Project Structure

```text
├── app/                  # Expo Router pages and layouts
│   ├── (tabs)/           # Main tab navigation screens
│   └── (onboarding)/     # First-time user setup screens
├── src/                  # Application source code
│   ├── components/       # Reusable UI components
│   ├── data/             # Mock data and constants
│   ├── store/            # Zustand global state stores
│   ├── theme/            # Design system, colors, spacing
│   ├── types/            # TypeScript interfaces
│   └── utils/            # Helper functions
├── assets/               # Static assets (images, fonts)
└── app.json              # Expo configuration
```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.
