
import React, { useEffect, useState, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import { useGame } from '../context/GameContext'; 
import SettingsModal from '../components/SettingsModal';

const { width } = Dimensions.get('window');

const ShopScreen = ({ navigation }) => {
  const fonts = useFont();
  const { coins, baseLives, bonusLives, selectBackground, timer, extraTimer, extraTimePurchased, buyLife, addExtraTime, buyBackground } = useGame();
  const [modalVisible, setModalVisible] = useState(false);

  const handlePurchase = async (actionOrBackgroundId, cost, isBackground = false) => {
      if (isBackground) {
        await buyBackground(actionOrBackgroundId);
        await selectBackground(actionOrBackgroundId);
      } else {
        await actionOrBackgroundId();
      }
  };

  return (
    <ImageBackground
      source={require('../../assets/shop/shopBg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            style={styles.back}
          >
            <Image source={require('../../assets/shop/back.png')} />
          </TouchableOpacity>
          <TouchableOpacity 
          onPress={() => setModalVisible(true)}
          style={styles.settings}>
            <Image source={require('../../assets/home/settings.png')} />
          </TouchableOpacity>
        </View>
        <View style={styles.resourcesContainer}>
          <View style={styles.resourcesWrapper}>
            <Image style={styles.coinImg} source={require('../../assets/shop/life.png')} />
            <Text style={[styles.livesText, { fontFamily: fonts.regular }]}>{bonusLives}</Text> 
          </View>
          <View style={styles.resourcesWrapper}>
            <Image style={styles.coinImg} source={require('../../assets/shop/time.png')} />
            <Text style={[styles.timeText, { fontFamily: fonts.regular }]}>{extraTimePurchased * 30}s</Text> 
          </View>
          <View style={styles.resourcesWrapper}>
            <Image style={styles.coinImg} source={require('../../assets/home/coins.png')} />
            <Text style={[styles.coinText, { fontFamily: fonts.regular }]}>{coins}</Text> 
          </View>
        </View>
        <ImageBackground 
    source={require('../../assets/shop/board.png')}
    style={styles.shopContainer}
  >
    <View style={{ margin: 20, paddingTop: 20 }}>
      <View style={styles.shopWrapper}>
        <Image source={require('../../assets/shop/lifeImg.png')} />
        <View>
          <Text style={[styles.text, { fontFamily: fonts.regular }]}>Save life</Text>
          <View style={styles.wrapperCoin}>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>50</Text>
            <Image source={require('../../assets/shop/coin.png')} />
          </View>
        </View>
        <TouchableOpacity 
          style={styles.play} 
          onPress={() => handlePurchase(buyLife, 50)}
          disabled={coins < 50} 
        >
          <Image source={coins >= 50 ? require('../../assets/shop/buy.png') : require('../../assets/shop/buyOff.png')} />
        </TouchableOpacity>
      </View>
      <View style={styles.shopWrapper}>
        <Image source={require('../../assets/shop/timeImg.png')} />
        <View>
          <Text style={[styles.text, { fontFamily: fonts.regular }]}>Extra time</Text>
          <View style={styles.wrapperCoin}>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>200</Text>
            <Image source={require('../../assets/shop/coin.png')} />
          </View>
        </View>
        <TouchableOpacity 
          style={styles.play} 
          onPress={() => handlePurchase(addExtraTime, 200)}
          disabled={coins < 200}
        >
          <Image source={coins >= 200 ? require('../../assets/shop/buy.png') : require('../../assets/shop/buyOff.png')} />
        </TouchableOpacity>
      </View>
      <View style={styles.shopWrapper}>
        <Image source={require('../../assets/shop/bgImg.png')} />
        <View>
          <Text style={[styles.text, { fontFamily: fonts.regular }]}>New land</Text>
          <View style={styles.wrapperCoin}>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>300</Text>
            <Image source={require('../../assets/shop/coin.png')} />
          </View>
        </View>
        <TouchableOpacity 
          style={styles.play} 
          onPress={() => handlePurchase('road', 300, true)}
          disabled={coins < 300}
        >
          <Image source={coins >= 300 ? require('../../assets/shop/buy.png') : require('../../assets/shop/buyOff.png')} />
        </TouchableOpacity>
      </View>
    </View>
  </ImageBackground>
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
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center',
  },
  resourcesContainer: {
    marginTop: 40,
    marginBottom: 40,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center',
  },
  resourcesWrapper: {
    alignItems: 'center',
  },
  coinImg: {},
  livesText: {
    position: 'absolute',
    top: 14,
    right: 28,
    color: '#fff',
    fontSize: 14,
  },
  timeText: {
    position: 'absolute',
    top: 14,
    right: 22,
    color: '#fff',
    fontSize: 14,
  },
  coinText: {
    position: 'absolute',
    top: 10,
    right: 16,
    color: '#fff',
    fontSize: 14,
  },
  text: {
    color: '#fff',
    fontSize: 14,
  },
  shopContainer: {
    padding: 20,
  },
  wrapperCoin: {
    flexDirection: 'row',
    justifyContent: 'center', 
    alignItems: 'center',
    gap: 4,
  },
  shopWrapper: {
    padding: 30,
    flexDirection: 'row',
    justifyContent: 'center', 
    alignItems: 'center',
    gap: 10,
  }
});

export default ShopScreen;