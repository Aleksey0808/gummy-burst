import React from 'react';
import { View, Text, TouchableOpacity, Image, Modal, StyleSheet, Linking } from 'react-native';
import { useFont } from '../context/FontContext';

const SettingsModal = ({ visibles, onStope }) => {
  const fonts = useFont();

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visibles}
      onRequestClose={onStope}
    >
      <View style={styles.modalCenteredView}>
        <View style={{marginTop: 100,}}>
        <View style={styles.modalView}>
          <View style={styles.linkButtonContainer}>
            <View style={styles.linkButtonWrapper}>
              <Image source={require('../../assets/modalSettings/terms.png')} />
          <TouchableOpacity
            onPress={() => Linking.openURL('https://adtrack.icu/gummyburst-terms')}
            style={styles.linkButton}
          >
            <Text style={[styles.linkText, { fontFamily: fonts.regular }]}>Terms and Conditions</Text>
          </TouchableOpacity>
          </View>
          <View style={styles.linkButtonWrapper}>
              <Image source={require('../../assets/modalSettings/terms.png')} />
          <TouchableOpacity
            onPress={() => Linking.openURL('https://adtrack.icu/gummyburst-policy')}
            style={styles.linkButton}
          >
            <Text style={[styles.linkText, { fontFamily: fonts.regular }]}>Privacy Policy</Text>
          </TouchableOpacity>
          </View>
          </View>
          <Image
            source={require('../../assets/modalSettings/board.png')}
            style={styles.modalImage}
          />
          </View>
        
        </View>
        <TouchableOpacity
            onPress={onStope}
            style={styles.closeButton}
          >
            <Image
              source={require('../../assets/modalSettings/close.png')}
              style={styles.closeImage}
            />
          </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalCenteredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00000080', 
  },
  modalView: {
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },
  linkButtonContainer: {
    alignItems: 'flex-start',
    position: 'absolute',
    top: 40,
    left: 50,
    zIndex: 999,
  },
  linkButtonWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  linkButton: { 
    marginVertical: 20,
  },
  linkText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  modalImage: {

  },
  closeButton: {
    marginTop: 'auto',
    marginBottom: 60,
  },
  closeImage: {
  },
});

export default SettingsModal;