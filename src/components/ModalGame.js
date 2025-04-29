import React, {useState} from 'react';
import { View, Text, TouchableOpacity, Image, Modal, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';
import { useGame } from '../context/GameContext';
import SettingsModal from '../components/SettingsModal';

const ModalGame = ({ visible, type, onClose, onRetry, onHome, level, subLevel, setGameWon }) => {
  const navigation = useNavigation();
  const fonts = useFont();
  const { nextSubLevel } = useGame();
   const [modalVisible, setModalVisible] = useState(false);

  const handleContinue = async () => {
    if (type === 'subLevelComplete' || type === 'levelComplete') {
      await nextSubLevel();
    }
    setGameWon(false);
    onClose();
  };

  const modalConfig = {
    lose: {
      image: require('../../assets/modal/lose.png'),
      buttonImage: require('../../assets/modal/restart.png'),
      buttonAction: () => {
        onRetry();
        onClose();
      },
    },
    subLevelComplete: {
      image: require('../../assets/modal/win.png'),
      buttonImage: require('../../assets/modal/next.png'),
      buttonAction: handleContinue,
    },
    levelComplete: {
      image: require('../../assets/modal/levelComplete.png'),
      buttonImage: require('../../assets/modal/nextLevel.png'),
      buttonAction: handleContinue,
    },
  };

  const config = modalConfig[type] || modalConfig.lose;

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Image source={config.image} style={styles.modalImage} />

          <View style={{ flexDirection: 'column', alignItems: 'center', gap: 20 }}>
            <View style={styles.buttonRow}>
              <TouchableOpacity onPress={config.buttonAction}>
                <Image source={require('../../assets/modal/retry.png')} style={styles.buttonImage} />
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={() => {
                  onHome();
                  setGameWon(false);
                  onClose();
                  navigation.reset({
                    index: 0,
                    routes: [{ name: 'Home' }],
                  });
                }}
              >
                <Image source={require('../../assets/modal/home.png')} style={styles.buttonImage} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setModalVisible(true)}>
                <Image source={require('../../assets/modal/settings.png')} style={styles.buttonImage} />
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.buttonPress} onPress={config.buttonAction}>
              <Image source={config.buttonImage} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <SettingsModal
        visibles={modalVisible}
        onStope={() => setModalVisible(false)}
    />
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
    // marginBottom: 100,
  },
  buttonImage: {
    marginHorizontal: 10,
  },
  buttonPress: {
    marginTop: 40,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default ModalGame;
