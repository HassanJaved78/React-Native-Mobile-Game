# 🧠 Memory Match Game

A fun and interactive **Memory Match Game** built with React Native. Test your memory by flipping cards, finding matching animal pairs, and completing the game in the fewest moves and shortest time possible.

The application features animated card flipping, sound effects, a game timer, pause and restart functionality, custom confirmation modals, and responsive layouts for portrait and landscape orientations.

---

## 📱 Features

### 🎮 Gameplay

- Flip cards to reveal hidden animals.
- Find matching pairs of animal cards.
- Each animal appears twice in the card deck.
- Cards that match remain revealed.
- Cards that do not match flip back automatically after a short delay.
- Prevents selecting more than two cards at a time.

### ⏱️ Game Statistics

- Tracks the number of card selections (moves).
- Tracks the time taken to complete the game.
- Displays completion time and total moves when the game is finished.
- Automatically detects when all pairs have been matched.

### ⏸️ Pause and Resume

- Pause the game at any time.
- Resume the game from where it was paused.
- The game timer stops while the game is paused.

### 🔄 Restart Game

- Restart the game whenever needed.
- Shuffle the cards into a new arrangement.
- Reset the timer and move counter.
- Clear previous card selections.

### 🔊 Sound Effects

The game includes sound effects for different interactions:

| Sound      | Purpose                     |
| ---------- | --------------------------- |
| Card Flip  | When a card is flipped      |
| Match      | When two cards match        |
| Mismatch   | When two cards do not match |
| Game Win   | When all pairs are found    |
| Button Tap | When restarting the game    |
| Game Start | When a new game begins      |

### 🎨 User Interface

- Purple-themed interface.
- Animated card-flipping effect using React Native Animated.
- Custom pause and exit confirmation modals.
- Game completion modal with results.
- Responsive layout for portrait and landscape orientations.

### 🚪 Navigation and Exit

- Home Screen and Game Screen navigation.
- Custom exit confirmation before leaving the game.
- Android hardware back-button handling.
- Returns to the Home Screen after confirming exit.

---

## 🛠️ Technologies Used

| Technology                | Purpose                                       |
| ------------------------- | --------------------------------------------- |
| React Native              | Cross-platform mobile application development |
| JavaScript                | Application logic                             |
| React Hooks               | State management and side effects             |
| React Navigation          | Screen navigation                             |
| React Native Animated     | Card flip animations                          |
| React Native Sound        | Game sound effects                            |
| React Native Size Matters | Responsive sizing                             |
| React Native Modal        | Pause, exit, and completion dialogs           |
| React Native FlatList     | Rendering the card grid                       |

---

## 📂 Project Structure

```text
MemoryMatch/
│
├── android/
│   └── app/
│       └── src/
│           └── main/
│               └── res/
│                   └── raw/
│                       ├── card_flip.mp3
│                       ├── match.mp3
│                       ├── mismatch.mp3
│                       ├── game_win.mp3
│                       ├── button_tap.mp3
│                       └── shuffle.mp3
│
├── assets/
│   └── sounds/
│       ├── card_flip.mp3
│       ├── match.mp3
│       ├── mismatch.mp3
│       ├── game_win.mp3
│       ├── button_tap.mp3
│       └── shuffle.mp3
│
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── PauseModal.js
│   │   │   └── ExitModal.js
│   │   │
│   │   └── memory/
│   │       └── MemoryCard.js
│   │
│   ├── data/
│   │   └── animals.js
│   │
│   ├── screens/
│   │   ├── HomeScreen.js
│   │   └── MemoryMatchScreen.js
│   │
│   └── utils/
│       └── soundManager.js
│
├── App.js
├── package.json
└── README.md
```

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/HassanJaved78/React-Native-Mobile-Game.git
```

Navigate to the project directory:

```bash
cd MemoryMatch
```

### 2. Install Dependencies

```bash
npm install
```

The project uses the following important packages:

```bash
npm install @react-navigation/native
npm install @react-navigation/native-stack
npm install react-native-screens
npm install react-native-safe-area-context
npm install react-native-sound
npm install react-native-size-matters
```

### 3. Android Setup

Sound files must be placed inside:

```text
android/app/src/main/res/raw/
```

Use lowercase filenames with underscores, for example:

```text
card_flip.mp3
game_win.mp3
```

Make sure the sound files are available in the Android raw resources directory.

### 4. iOS Setup

Install the CocoaPods dependencies:

```bash
npx pod-install
```

Open the iOS project in Xcode and add the sound files to the application target.

Make sure the audio files are included in **Build Phases → Copy Bundle Resources** so they are available inside the app bundle.

---

## ▶️ Running the Application

### Run on Android

Start an Android emulator or connect an Android device, then execute:

```bash
npx react-native run-android
```

### Run on iOS

On macOS, with Xcode installed and an iOS simulator or device available:

```bash
npx react-native run-ios
```

---

## 🧩 How the Game Works

### 1. Card Generation

The animal data is stored in:

```text
src/data/animals.js
```

Each animal contains:

- `id` – Unique animal identifier.
- `name` – Animal name.
- `image` – Animal image.

The game creates two copies of each animal using `flatMap()`.

Each card receives a unique `cardId` so that the two copies can be managed independently.

### 2. Card Shuffling

The duplicated cards are shuffled using JavaScript's array sorting and a random comparison function.

This creates a different card arrangement when the game starts or restarts.

### 3. Card Matching

When a player selects a card:

1. The card flips to reveal its animal.
2. The selected card is stored.
3. When a second card is selected, the game compares their animal IDs.
4. If the IDs match, both cards remain revealed.
5. If they do not match, both cards flip back after a short delay.

### 4. Game Completion

The game checks whether every card has been matched.

When all cards are matched:

- The game completion modal appears.
- The final move count is displayed.
- The completion time is displayed.
- A game-win sound effect is played.
- The player can start another game using the Play Again button.

### 5. Timer

The game timer starts when the player flips the first card.

It updates every second and stops when:

- The game is paused.
- The game is completed.

Restarting the game resets the timer.

---

## 🧱 Main Components

| Component              | Responsibility                                                   |
| ---------------------- | ---------------------------------------------------------------- |
| `App.js`               | Configures the navigation container and screen stack.            |
| `HomeScreen.js`        | Displays the home screen and starts the game.                    |
| `MemoryMatchScreen.js` | Handles gameplay, cards, timer, moves, matching, and navigation. |
| `MemoryCard.js`        | Displays individual cards and handles flip animations.           |
| `PauseModal.js`        | Provides Resume, Restart, and Exit actions.                      |
| `ExitModal.js`         | Displays custom exit confirmation.                               |
| `animals.js`           | Stores the animal data used by the game.                         |
| `soundManager.js`      | Manages game sound effects.                                      |

---

## 📐 Responsive Layout

The game uses `useWindowDimensions()` to detect the current screen dimensions.

The card grid adjusts according to the device orientation:

| Orientation | Number of Columns |
| ----------- | ----------------: |
| Portrait    |                 3 |
| Landscape   |                 6 |

The `react-native-size-matters` library is also used to help scale dimensions across different screen sizes.

---

## 🔊 Sound Configuration

The game uses `react-native-sound` to play audio effects.

Sound files are loaded from the application bundle, and the sound manager provides a reusable `playSound()` function.

Example usage:

```javascript
import { playSound } from '../utils/soundManager';

// Play card flip sound
playSound('cardFlip');

// Play matching sound
playSound('match');

// Play mismatch sound
playSound('mismatch');

// Play game completion sound
playSound('gameWin');
```

---

## 🚀 Future Improvements

The project can be extended with additional features in the future:

- Multiple difficulty levels (Easy, Medium, Hard).
- High-score system.
- Best-time tracking.
- Different card themes and categories.
- More animal collections.
- Sound settings to enable or disable audio.
- Background music.
- Improved animations and visual effects.
- Player profiles and progress tracking.

---

## 📌 Project Status

**Current Status:** Core Memory Match gameplay and user interface implemented.

The project includes card matching, animations, sound effects, game statistics, pause and restart functionality, custom exit confirmation, and screen navigation.

---

## 👨‍💻 Development

This project was developed using React Native with a component-based structure.

The application is organized into separate screens, reusable components, data files, and utility functions to keep the code maintainable and easy to extend.

---

## 📱 Screenshots

### Home

![Home Screen](screenshots/home_screen.jpeg)

### Game

![Game Screen](screenshots/game_screen.jpeg)

### Gameplay

![Gameplay Screen](screenshots/gameplay_screen.jpeg)

### Pause

![Pause Screen](screenshots/pause_screen.jpeg)

### Exit

![Exit Screen](screenshots/exit_screen.jpeg)

---

**Enjoy playing Memory Match! 🧠🎮**
