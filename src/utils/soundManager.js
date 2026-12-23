import Sound from 'react-native-sound';

Sound.setCategory('Playback');

const sounds = {
  cardFlip: 'card_flip.mp3',
  match: 'match.mp3',
  mismatch: 'mismatch.mp3',
  gameWin: 'game_win.mp3',
  buttonTap: 'button_tap.mp3',
  gameStart: 'game_start.mp3',
};

const loadedSounds = {};

Object.entries(sounds).forEach(([key, filename]) => {
  loadedSounds[key] = new Sound(filename, Sound.MAIN_BUNDLE, error => {
    if (error) {
      console.log(`Failed to load ${filename}:`, error);
      return;
    }

    console.log(`${filename} loaded successfully`);
  });
});

export const playSound = soundName => {
  const sound = loadedSounds[soundName];

  if (!sound) {
    console.log('Sound not found:', soundName);
    return;
  }

  sound.stop(() => {
    sound.play(success => {
      if (!success) {
        console.log('Playback failed:', soundName);
      }
    });
  });
};
