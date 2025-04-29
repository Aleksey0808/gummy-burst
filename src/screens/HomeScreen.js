import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  ScrollView,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import { useGame } from '../context/GameContext'; 
import SettingsModal from '../components/SettingsModal';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const { coins, maxLevel, level, subLevel, setLevelAndSubLevel } = useGame(); 
  const [modalVisible, setModalVisible] = useState(false);

  const handlePlay = () => {
    const targetLevel = maxLevel;
    const targetSubLevel = level === maxLevel && subLevel < 3 ? subLevel : 1;
    setLevelAndSubLevel(targetLevel, targetSubLevel);
    navigation.navigate('Game');
  };

  return (
    <ImageBackground
      source={require('../../assets/home/bg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <View style={styles.coinWrapper}>
            <Image
              style={styles.coinImg}
              source={require('../../assets/home/coins.png')}
            />
            <Text style={[styles.coinText, { fontFamily: fonts.regular }]}>{coins}</Text> 
          </View>
          <TouchableOpacity 
          onPress={() => setModalVisible(true)}
          style={styles.settings}>
            <Image
              source={require('../../assets/home/settings.png')}
            />
          </TouchableOpacity>
        </View>
        <Image
          style={styles.title}
          source={require('../../assets/welcome/title.png')}
        />
        <View style={styles.buttonContainer}>
          <View style={styles.buttonWrapper}>
            <TouchableOpacity 
              onPress={handlePlay} 
              style={styles.play}
            >
              <Image source={require('../../assets/home/play.png')} />
            </TouchableOpacity>
          </View>
          <View style={styles.buttonWrapper}>
            <TouchableOpacity 
              onPress={() => navigation.navigate('Shop')}
              style={styles.play}
            >
              <Image source={require('../../assets/home/shop.png')} />
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => navigation.navigate('Level')}
              style={styles.play}
            >
              <Image source={require('../../assets/home/level.png')} />
            </TouchableOpacity>
          </View>
        </View>
        <SettingsModal
          visibles={modalVisible}
          onStope={() => setModalVisible(false)}
    />
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  header: {
    width: '100%',
    // flexDirection: 'row',
    justifyContent: 'center', 
    alignItems: 'center',
  },
  coinWrapper: {
    // position: 'relative',
    // justifyContent: 'flex-start', 
    alignItems: 'center',
  },
  coinImg: {
    
  },
  coinText: {
    position: 'absolute',
    top: 10,
    right: 16,
    color: '#fff',
    fontSize: 14,
  },
  settings: {
    position: 'absolute',
    // top: 10,
    right: 8,
  },
  buttonWrapper: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'center', 
    alignItems: 'center',
    gap: 10,
  }
});

export default HomeScreen;