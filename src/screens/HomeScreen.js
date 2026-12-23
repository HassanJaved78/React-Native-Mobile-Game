import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🐼 🦁 🐸</Text>

      <Text style={styles.title}>Memory Match</Text>

      <Text style={styles.subtitle}>Find the matching animals!</Text>

      <TouchableOpacity
        style={styles.playButton}
        onPress={() => navigation.navigate('MemoryMatch')}
      >
        <Text style={styles.playButtonText}>PLAY GAME</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3EFFF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  emoji: {
    fontSize: 55,
    marginBottom: 20,
  },

  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#6C4AB6',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 17,
    color: '#777',
    marginBottom: 40,
  },

  playButton: {
    backgroundColor: '#6C4AB6',
    paddingVertical: 16,
    paddingHorizontal: 55,
    borderRadius: 15,
    elevation: 5,
  },

  playButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
