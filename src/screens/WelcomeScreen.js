import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const [step, setStep] = useState(0);

  const stepsData = [
    {
      image: require('../../assets/welcome/title.png'),
    },
    {
      image: require('../../assets/welcome/example.png'),
      text: require('../../assets/welcome/text1.png'),
    },
    {
      image: require('../../assets/welcome/example.png'),
      text: require('../../assets/welcome/text2.png'),
    },
  ];

  const handleNext = () => {
    if (step < stepsData.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      navigation.navigate('Home');
    }
  };

  const handleSkip = () => {
      navigation.navigate('Home');
  };

  return (
    <ImageBackground
      source={require('../../assets/welcome/bgWelcome.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
        <View style={styles.dotsContainer}>
          {stepsData.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                step === index ? styles.activeDot : styles.inactiveDot,
              ]}
            />
          ))}
        </View>
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
            <Image source={require('../../assets/welcome/skip.png')} />
        </TouchableOpacity>
        </View>
        <View style={styles.imageContainer}>
          <Image source={stepsData[step].image} style={styles.stepImage} />
          <Image source={stepsData[step].text} style={styles.stepImage} />
        </View>

        <View style={styles.footer}>
          <View style={{justifyContent: 'center', gap: 5,}}>
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Image source={require('../../assets/welcome/next.png')} />
          </TouchableOpacity>
          </View>
        </View>
        <Image style={styles.bear} source={require('../../assets/welcome/bear.png')} />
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
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 10,
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center',
    padding: 10,
  },
  imageContainer: {
    flex: 1,
    alignItems: 'center',
  },
  stepImage: {
    resizeMode: 'contain',
  },
  footer: {
    alignItems: 'center',
    alignSelf: 'flex-end',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  nextButton: {
  
  },
  skipButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotsContainer: {
    flexDirection: 'row',
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: '#C000A3', 
  },
  inactiveDot: {
    backgroundColor: '#fff',
    opacity: 0.5,
  },
  bear: {
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
});

export default WelcomeScreen;