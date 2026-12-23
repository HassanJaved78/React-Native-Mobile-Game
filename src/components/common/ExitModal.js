import { Modal, Text, TouchableOpacity, StyleSheet, View } from 'react-native';

export default function ({ visible, setShowExitModal, handleExit }) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={() => setShowExitModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Exit Game?</Text>

          <Text style={styles.exitMessage}>
            Are you sure you want to exit? Your current game progress will be
            lost.
          </Text>

          <TouchableOpacity style={styles.modalButton} onPress={handleExit}>
            <Text style={styles.modalButtonText}>Yes, Exit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.modalButton, styles.cancelButton]}
            onPress={() => setShowExitModal(false)}
          >
            <Text style={styles.modalButtonText}>Cancel</Text>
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

  exitMessage: {
    fontSize: 16,
    color: '#555555',
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 23,
  },

  cancelButton: {
    backgroundColor: '#999999',
  },
});
