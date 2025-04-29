import React from 'react';
import { View, Text, TouchableOpacity, Image, Modal, StyleSheet } from 'react-native';
import { useFont } from '../context/FontContext';
import { useGame } from '../context/GameContext';

const ModalExtra = ({ visible, type, onClose }) => {
  const fonts = useFont();
  const {
    extraTimePurchased,
    bonusLives,
    useExtraTime,
    useBonusLife,
    coins,
    buyLife,
  } = useGame();

  const config = {
    timeOut: {
      image: require('../../assets/modal/addExtraTime.png'),
      imageLogo: require('../../assets/modal/timeOut.png'),
      buttonImage: require('../../assets/modal/add.png'),
      buttonAction: () => {
        useExtraTime();
        onClose();
      },
      available: extraTimePurchased > 0,
    },
    livesOut: {
      image: require('../../assets/modal/livesOutBear.png'),
      imageLogo: require('../../assets/modal/livesOut.png'),
      buttonImage: require('../../assets/modal/use.png'),
      buttonAction: () => {
        useBonusLife();
        onClose();
        buyLife
      },
      available: bonusLives > 0,
    },
  };

  const current = config[type];

  if (!current?.available) return null;

  return (
    <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Image source={current.image} style={styles.modalImage} />
          <Image source={current.imageLogo}  />
        
          <TouchableOpacity onPress={current.buttonAction} style={styles.buttonPress}>
            <Image source={current.buttonImage} />
          </TouchableOpacity>
  
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  modalView: {
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },
  modalImage: {
    marginBottom: -60,
  },
  buttonPress: {
    // marginTop: 20,
  },
  buyButton: {
    // marginTop: 20,
    alignItems: 'center',
  },
});

export default ModalExtra;
