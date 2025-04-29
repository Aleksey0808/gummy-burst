import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  ScrollView,
  Image,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import { useGame } from '../context/GameContext';
import SettingsModal from '../components/SettingsModal';

const { width } = Dimensions.get('window');

const levelImg = [
  require('../../assets/level/active/1.png'),
  require('../../assets/level/active/2.png'),
  require('../../assets/level/active/3.png'),
  require('../../assets/level/active/4.png'),
  require('../../assets/level/active/5.png'),
  require('../../assets/level/active/6.png'),
  require('../../assets/level/active/7.png'),
  require('../../assets/level/active/8.png'),
  require('../../assets/level/active/9.png'),
  require('../../assets/level/active/10.png'),
  require('../../assets/level/active/11.png'),
  require('../../assets/level/active/12.png'),
];

const lockedlImg = [
  require('../../assets/level/locked/1.png'),
  require('../../assets/level/locked/2.png'),
  require('../../assets/level/locked/3.png'),
  require('../../assets/level/locked/4.png'),
  require('../../assets/level/locked/5.png'),
  require('../../assets/level/locked/6.png'),
  require('../../assets/level/locked/7.png'),
  require('../../assets/level/locked/8.png'),
  require('../../assets/level/locked/9.png'),
  require('../../assets/level/locked/10.png'),
  require('../../assets/level/locked/11.png'),
  require('../../assets/level/locked/12.png'),
];

const LevelScreen = ({ navigation }) => {
  const fonts = useFont();
  const { level, maxLevel, setLevelAndSubLevel } = useGame();
  const [modalVisible, setModalVisible] = useState(false);

  const levels = Array.from({ length: 12 }, (_, i) => i + 1);

  const isLevelUnlocked = (lvl) => lvl <= maxLevel;

  const renderLevelItem = ({ item: lvl }) => {
    const isUnlocked = isLevelUnlocked(lvl);
    const isLeft = lvl % 2 !== 0;
  
    return (
      <View style={[styles.levelContainer, isLeft ? styles.levelLeft : styles.levelRight]}>
        <TouchableOpacity
          disabled={!isUnlocked}
          onPress={() => {
            setLevelAndSubLevel(lvl, 1); 
            navigation.navigate('Game'); 
          }}
          style={styles.levelButton}
        >
          <Image
            source={isUnlocked ? levelImg[lvl - 1] : lockedlImg[lvl - 1]}
            style={styles.levelImage}
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <ImageBackground
      source={require('../../assets/level/levelBg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
            <Image source={require('../../assets/shop/back.png')} style={styles.icon} />
          </TouchableOpacity>
          <Image source={require('../../assets/level/level.png')} style={styles.headerImage} />
          <TouchableOpacity
            style={styles.settings}
            onPress={() => setModalVisible(true)}
          >
            <Image source={require('../../assets/home/settings.png')} style={styles.icon} />
          </TouchableOpacity>
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
        >
          <Image
            source={require('../../assets/level/line.png')}
            style={styles.line}
            resizeMode="contain"
          />
          <FlatList
            data={levels}
            renderItem={renderLevelItem}
            keyExtractor={(item) => item.toString()}
            style={styles.levelList}
            scrollEnabled={false}
            contentContainerStyle={{ paddingBottom: 100 }}
          />
        </ScrollView>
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
  scrollView: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    alignItems: 'center',
    paddingBottom: 100,
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  back: {
    padding: 10,
  },
  settings: {
    padding: 10,
  },
  headerImage: {
    resizeMode: 'contain',
  },
  icon: {
  },
  line: {
    alignSelf: 'center',
  },
  levelList: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  levelContainer: {
    marginVertical: 20,
    alignItems: 'center',
  },
  levelLeft: {
    marginRight: width * 0.5,
  },
  levelRight: {
    marginLeft: width * 0.6,
  },
  levelButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelImage: {
    // width: 60,
    // height: 60,
  },
});

export default LevelScreen;