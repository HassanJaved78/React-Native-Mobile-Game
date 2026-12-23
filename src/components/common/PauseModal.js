import { Modal, Text, TouchableOpacity, View, StyleSheet } from 'react-native';

export default function PauseModal({
  isPaused,
  setIsPaused,
  restartGame,
  confirmExit,
}) {
  return (
    <Modal
      visible={isPaused}
      transparent
      animationType="fade"
      onRequestClose={() => setIsPaused(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Game Paused</Text>

          <TouchableOpacity
            style={styles.modalButton}
            onPress={() => setIsPaused(false)}
          >
            <Text style={styles.modalButtonText}>Resume</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modalButton}
            onPress={() => {
              setIsPaused(false);
              restartGame();
            }}
          >
            <Text style={styles.modalButtonText}>Restart</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modalButton}
            onPress={() => {
              //   setIsPaused(false);
              //   BackHandler.exitApp();
              //   navigation.navigate('Home');
              confirmExit();
            }}
          >
            <Text style={styles.modalButtonText}>Exit</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContainer: {
    width: '80%',
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
  },

  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  modalButton: {
    backgroundColor: '#6C4AB6',
    padding: 14,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginVertical: 6,
  },

  modalButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
