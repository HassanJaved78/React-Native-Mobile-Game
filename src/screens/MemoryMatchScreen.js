import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  useWindowDimensions,
  Modal,
  TouchableOpacity,
} from 'react-native';
import { s, vs } from 'react-native-size-matters';

import { animals } from '../data/animals';

import MemoryCard from '../components/memory/MemoryCard';

const shuffleCards = () => {
  // first we create pair of each card so we hav two card and give each a unique id
  const pairedAnimals = animals.flatMap(animal => [
    // flatmap -> if we have more than one array in output, it combines all array elemenst into a single array

    //first we are creating two animals with unique id to distinguish them
    { ...animal, cardId: `${animal.id}-1` },
    { ...animal, cardId: `${animal.id}-2` },
  ]);

  // second we randonmly wort each card
  return pairedAnimals.sort(() => Math.random() - 0.5);
};

export default function MemoryMatchScreen() {
  const [cards, setCards] = useState(shuffleCards());
  const [selectedCards, setSelectedCards] = useState([]);

  const [moves, setMoves] = useState(0);

  const [seconds, setSeconds] = useState(0);
  const [isGameStarted, setIsGameStarted] = useState(false);

  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  const numColumns = isLandscape ? 6 : 3;

  const handleCardPress = selectedCard => {
    // only two cards can be selected at a time
    if (selectedCards.length === 2) return;

    if (selectedCard.isFlipped || selectedCard.isMatched) return;

    setIsGameStarted(true);
    // flip selected card
    setCards(prevCards =>
      prevCards.map(card =>
        card.cardId === selectedCard.cardId
          ? { ...card, isFlipped: true }
          : card,
      ),
    );

    setMoves(prevMoves => prevMoves + 1);

    // check if first card is being selected
    if (selectedCards.length === 0) {
      setSelectedCards(prev => [...prev, selectedCard]);
      return;
    }

    // if we are seecting second card, we check if amtch or not
    const firstCard = selectedCards[0];

    // add card to selected cards
    setSelectedCards(prev => [...prev, selectedCard]);

    // increase moves

    // check after two cards are selected to see if they match
    if (firstCard.id === selectedCard.id) {
      setCards(prevCards =>
        prevCards.map(card =>
          card.id === firstCard.id ? { ...card, isMatched: true } : card,
        ),
      );

      // selected cards
      setSelectedCards([]);
    }
    // if cards do not match
    else {
      // flip selected cards after 1 sec
      setTimeout(() => {
        setCards(prevCards =>
          prevCards.map(card =>
            card.cardId === firstCard.cardId ||
            card.cardId === selectedCard.cardId
              ? { ...card, isFlipped: false }
              : card,
          ),
        );

        // reset selected cards
        setSelectedCards([]);
      }, 750);
    }
  };

  const restartGame = () => {
    setCards(shuffleCards());
    setSelectedCards([]);
    setMoves(0);
    setSeconds(0);
    setIsGameStarted(false);
  };

  const formatTime = () => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, '0')}:${String(
      remainingSeconds,
    ).padStart(2, '0')}`;
  };

  const isGameCompleted = cards.every(card => card.isMatched);

  useEffect(() => {
    if (!isGameStarted || isGameCompleted) return;

    const timer = setInterval(() => {
      setSeconds(prevSeconds => prevSeconds + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isGameStarted, isGameCompleted]);

  return (
    <View style={styles.container}>
      <View style={{ flex: 1, width: '100%' }}>
        <FlatList
          style={styles.cardsContainer}
          key={`memory-grid-${numColumns}`}
          data={cards}
          renderItem={({ item }) => (
            <MemoryCard
              handlePress={() => handleCardPress(item)}
              data={item}
              isFlipped={item.isFlipped || item.isMatched}
            />
          )}
          keyExtractor={item => item.cardId}
          numColumns={numColumns}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.cardRow}
          ListHeaderComponent={
            <View
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                // backgroundColor: 'red',
                marginBottom: isLandscape ? 0 : vs(8),
              }}
            >
              <Text style={styles.title}>Memory Match</Text>

              <Text style={styles.subtitle}>
                Find the matching animal pairs!
              </Text>
            </View>
          }
          ListFooterComponent={
            <View
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-evenly',
                // backgroundColor: 'red',
              }}
            >
              <Text style={styles.movesText}>Moves: {moves}</Text>

              <Text style={styles.timerText}>Time: {formatTime()}</Text>
            </View>
          }
        />
      </View>

      {/* show modal after game completed */}
      {isGameCompleted && (
        <Modal
          visible={isGameCompleted}
          transparent={true}
          animationType="fade"
          onRequestClose={restartGame}
        >
          <View style={styles.modalOverlay}>
            <View
              style={[
                styles.modalContainer,
                { height: isLandscape ? '70%' : '50%' },
              ]}
            >
              <Text style={styles.modalTitle}>Congratulations</Text>

              <Text style={styles.modalMessage}>You Completed the game</Text>

              <Text style={styles.modalText}>Total Moves: {moves}</Text>

              <Text style={styles.movesResult}>
                Completion Time: {formatTime()}
              </Text>

              <TouchableOpacity
                style={styles.restartButton}
                onPress={restartGame}
              >
                <Text style={styles.restartButtonText}>Play Again</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F0FF',
    alignItems: 'center',
  },
  cardsContainer: {
    flex: 1,
    width: '100%',
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#673AB7',
  },

  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: vs(8),
  },
  grid: {
    flexGrow: 1,
    paddingHorizontal: s(12),
    paddingVertical: s(10),
  },
  cardRow: {
    flex: 1,
    gap: s(12),
    marginBottom: s(12),
  },
  movesText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#673AB7',
    // marginTop: vs(15),
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0, 0.7)',
  },

  modalContainer: {
    backgroundColor: 'white',
    width: '70%',
    elevation: 5,
    borderRadius: s(5),
    padding: s(12),
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: s(24),
    fontWeight: 'bold',
    color: '#673AB7',
    textAlign: 'center',
  },

  modalMessage: {
    fontSize: s(16),
    color: '#666666',
    marginTop: vs(12),
  },

  modalText: {
    fontSize: s(18),
    fontWeight: 'bold',
    color: '#673AB7',
    marginTop: vs(20),
  },

  restartButton: {
    backgroundColor: '#673AB7',
    paddingVertical: vs(12),
    paddingHorizontal: s(35),
    borderRadius: s(12),
    marginTop: vs(25),
    borderWidth: 1,
  },

  restartButtonText: {
    color: '#FFFFFF',
    fontSize: s(16),
    fontWeight: 'bold',
  },

  timerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#673AB7',
    // marginBottom: vs(8),
  },
  movesResult: {
    fontSize: 18,
    fontWeight: 'bold',
    // color: '#673AB7',
    marginTop: vs(8),
  },
});
