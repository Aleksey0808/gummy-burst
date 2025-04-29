import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  FlatList, 
  Image, 
  ImageBackground 
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFont } from '../context/FontContext';
import { useGame } from '../context/GameContext';
import Card from '../components/Card';
import { gummyImages } from '../helpers/gummyImages';
import { SafeAreaView } from 'react-native-safe-area-context';
import ModalGame from '../components/ModalGame';
import ModalExtra from '../components/ModalExtra';

const shuffleArray = (array) => array.sort(() => Math.random() - 0.5);

const backgroundImages = {
  default: require('../../assets/game/bg/1.png'),
  road: require('../../assets/game/bg/2.png'),
  gummy: require('../../assets/game/bg/3.png'),
  mountains: require('../../assets/game/bg/4.png'),
  sky: require('../../assets/game/bg/5.png'),
};

const GameScreen = () => {
  const navigation = useNavigation();
  const fonts = useFont();
  const [modalType, setModalType] = useState('lose');
  const [modalTypeExtra, setModalTypeExtra] = useState(null);
  const [modalVisibleGame, setModalVisibleGame] = useState(false);
  const [modalVisibleExtra, setModalVisibleExtra] = useState(false);

  const { 
    coins, 
    addCoins, 
    baseLives, 
    useLife, 
    useBonusLife,
    timer, 
    setTimer, 
    extraTimer, 
    setExtraTimer, 
    isExtraTimeActive, 
    extraTimePurchased, 
    addLife, 
    isPaused, 
    pauseTimer, 
    resumeTimer, 
    resetTimer, 
    level, 
    subLevel, 
    cardCount, 
    nextSubLevel, 
    currentBackground,
    setIsExtraTimeActive,
    bonusLives
  } = useGame();

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (baseLives < 3) {
        addLife();
      }
    }, 6000);
    return () => clearInterval(intervalId);
  }, [baseLives, addLife]);

  const initializeCards = () => {
    const pairCount = cardCount / 2;
    const shuffledImages = shuffleArray([...gummyImages]).slice(0, pairCount);
    const pairedImages = [...shuffledImages, ...shuffledImages].map((image, index) => ({
      id: index,
      image,
      isFlipped: true,
      isMatched: false,
    }));
    return shuffleArray(pairedImages);
  };

  useEffect(() => {
    if (modalType === 'subLevelComplete' && gameWon) {
      restartLevel();
    }
  }, [cardCount, modalType, gameWon]);
  
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);

  useEffect(() => {
    const newCards = initializeCards();
    setCards(newCards);
    const timerId = setTimeout(() => {
      setCards((prev) => prev.map((card) => ({ ...card, isFlipped: false })));
    }, 2000);
    return () => clearTimeout(timerId);
  }, [cardCount]);
  
  useEffect(() => {
    let interval = null;
  
    if (!isPaused && !gameWon) {
      if (timer > 0) {
        interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      } else if (isExtraTimeActive && extraTimer > 0) {
        interval = setInterval(() => setExtraTimer((prev) => prev - 1), 1000);
      } else if (timer <= 0 && extraTimer <= 0) {
        setFlippedCards([]);
        setCards((prev) => prev.map((card) => ({ ...card, isFlipped: false })));
        setIsExtraTimeActive(false);
      
        if (extraTimePurchased > 0) {
          setModalTypeExtra('timeOut'); 
          setModalVisibleExtra(true);
        } else {
          setModalType('timeOut');
          setModalVisibleGame(true);
        }
      }
    }
  
    return () => clearInterval(interval);
  }, [timer, extraTimer, isPaused, gameWon, isExtraTimeActive]);
  
  const handleCardPress = (card) => {
    if (timer <= 0 || flippedCards.length >= 2 || card.isFlipped || card.isMatched || gameWon) return;
    const updatedCards = cards.map((c) => (c.id === card.id ? { ...c, isFlipped: true } : c));
    setCards(updatedCards);
    setFlippedCards([...flippedCards, card]);
  };

  useEffect(() => {
    if (flippedCards.length === 2 && timer > 0) {
      const [first, second] = flippedCards;
      setMoves((prev) => prev + 1);
      if (first.image === second.image) {
        setCards((prev) => prev.map((c) => (c.image === first.image ? { ...c, isMatched: true } : c)));
        addCoins(10);
        setFlippedCards([]);
      } else {
        setTimeout(() => {
          setCards((prev) => prev.map((c) => (c.id === first.id || c.id === second.id ? { ...c, isFlipped: false } : c)));
          useLife();
          setFlippedCards([]);
        }, 1000);
      }
    }   
  }, [flippedCards, cards, level, subLevel, baseLives]);

  useEffect(() => {
    if (cards.length > 0 && cards.every((card) => card.isMatched)) {
      setGameWon(true);
      setTimeout(() => {
        if (subLevel === 3) {
          setModalType('levelComplete');
        } else {
          setModalType('subLevelComplete');
        }
        setModalVisibleGame(true);
      }, 300); 
    }
  }, [cards]);
  
  useEffect(() => {
    if (baseLives <= 0) {
      pauseTimer();
      if (bonusLives > 0) {
        setModalTypeExtra('livesOut');
        setModalVisibleExtra(true);
      } else {
        setModalType('livesOut');
        setModalVisibleGame(true);
      }
    }
  }, [baseLives, bonusLives]);
  
  const restartLevel = () => {
    const newCards = initializeCards();
    setCards(newCards);
    setFlippedCards([]);
    setMoves(0);
    setGameWon(false);
    resetTimer(60);
    resumeTimer();
  
    setTimeout(() => {
      setCards((prev) => prev.map((card) => ({ ...card, isFlipped: false })));
    }, 2000);
  };
  
  const togglePause = () => {
    if (isPaused) resumeTimer();
    else pauseTimer();
  };

  const renderHearts = () => {
    const hearts = [];
    for (let i = 0; i < 3; i++) {
      hearts.push(
        <Image
          key={i}
          source={i < baseLives ? require('../../assets/game/full.png') : require('../../assets/game/broken.png')}
          style={styles.heart}
        />
      );
    }
    return hearts;
  };

  const renderCard = ({ item }) => (
    <Card
      isFlipped={item.isFlipped || item.isMatched}
      fruitImage={item.image}
      onPress={() => handleCardPress(item)}
    />
  );

  const getNumColumns = () => {
    if (cardCount <= 12) return 4;
    if (cardCount <= 16) return 4;
    if (cardCount <= 20) return 4;
    return 6;
  };

  return (
    <ImageBackground source={backgroundImages[currentBackground] || backgroundImages.default} style={styles.background}>
      <SafeAreaView style={styles.container}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={togglePause}>
            <Image source={require('../../assets/game/pause.png')} style={styles.pauseIcon} />
          </TouchableOpacity>
          <View style={styles.hearts}>{renderHearts()}</View>
          <View style={styles.timerContainer}>
            <Image source={require('../../assets/game/timer.png')} style={styles.timerIcon} />
            <Text style={[styles.timerText, { fontFamily: fonts.regular }]}>
              {isExtraTimeActive && extraTimer > 0 ? extraTimer : timer}s
            </Text>
          </View>
        </View>
        <LinearGradient
        colors={['#FFFFFF10', '#FFFFFF40', '#FFFFFF10']}
        start={{ x: 0, y: 0.5 }} 
        end={{ x: 1, y: 0.5 }}  
        style={styles.livesTextWrapper}
      >
        <Text style={[styles.levelText, { fontFamily: fonts.regular }]}>Level {level}.{subLevel}</Text>
        </LinearGradient>
        <FlatList
          data={cards}
          renderItem={renderCard}
          keyExtractor={(item) => item.id.toString()}
          numColumns={getNumColumns()}
          contentContainerStyle={styles.grid}
          key={cardCount}
        />
     <ModalGame
      visible={modalVisibleGame}
      type={modalType}
      onClose={() => setModalVisibleGame(false)}
      onRetry={restartLevel}
      onHome={() => {
        setTimer(60);
        setIsExtraTimeActive(false);
        setModalVisibleGame(false);
        setModalType(null);
        setGameWon(false);
        navigation.reset({
          index: 0,
          routes: [{ name: 'Home' }],
        });
      }}
      level={level}
      subLevel={subLevel}
      setGameWon={setGameWon}
    />

    <ModalExtra
      visible={modalVisibleExtra}
      type={modalTypeExtra}
      onClose={() => setModalVisibleExtra(false)}
    />

      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  background: { 
    flex: 1, 
    padding: 20 
  },
  topBar: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 10 
  },
  pauseIcon: { 

  },
  hearts: { 
    flexDirection: 'row', 
    marginRight: -40,
  },
  heart: { 
    marginHorizontal: 5 
  },
  timerContainer: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  timerIcon: { 
    marginRight: 5 
  },
  timerText: { 
    position: 'absolute',
    left: 50,
    top: 10,
    fontSize: 18, 
    color: '#fff' 
  },
  livesTextWrapper: {
  },
  levelText: { 
    fontSize: 20, 
    color: '#fff', 
    textAlign: 'center', 
    marginBottom: 10 
  },
  grid: { 
    alignItems: 'center',
    gap: 10,
  },
});

export default GameScreen;