import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [coins, setCoins] = useState(0);
  const [baseLives, setBaseLives] = useState(3);
  const [bonusLives, setBonusLives] = useState(0);
  const [timer, setTimer] = useState(60);
  const [extraTimer, setExtraTimer] = useState(0);
  const [isExtraTimeActive, setIsExtraTimeActive] = useState(false);
  const [extraTimePurchased, setExtraTimePurchased] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [level, setLevel] = useState(1);
  const [maxLevel, setMaxLevel] = useState(1);
  const [subLevel, setSubLevel] = useState(1);
  const [cardCount, setCardCount] = useState(6);
  const [purchasedBackgrounds, setPurchasedBackgrounds] = useState(['default']); 
  const [currentBackground, setCurrentBackground] = useState('default'); 

  const availableBackgrounds = [
    { id: 'default', name: 'Default', price: 0 },
    { id: 'road', name: 'Candy Land', price: 300 },
    { id: 'gummy', name: 'Space Galaxy', price: 300 },
    { id: 'mountains', name: 'Candy Land', price: 300 },
    { id: 'sky', name: 'Space Galaxy', price: 300 },
  ];

  useEffect(() => {
    const loadGameData = async () => {
      try {
        const storedCoins = await AsyncStorage.getItem('coins');
        if (storedCoins !== null) setCoins(Number(storedCoins));

        const storedBaseLives = await AsyncStorage.getItem('baseLives');
        if (storedBaseLives !== null) setBaseLives(Number(storedBaseLives));
        
        const storedBonusLives = await AsyncStorage.getItem('bonusLives');
        if (storedBonusLives !== null) setBonusLives(Number(storedBonusLives));

        const storedLevel = await AsyncStorage.getItem('level');
        if (storedLevel !== null) setLevel(Number(storedLevel));

        const storedSubLevel = await AsyncStorage.getItem('subLevel');
        if (storedSubLevel !== null) setSubLevel(Number(storedSubLevel));

        const storedMaxLevel = await AsyncStorage.getItem('maxLevel');
        if (storedMaxLevel !== null) setMaxLevel(Number(storedMaxLevel));

        const storedBackgrounds = await AsyncStorage.getItem('purchasedBackgrounds');
        if (storedBackgrounds !== null) setPurchasedBackgrounds(JSON.parse(storedBackgrounds));

        const storedCurrentBackground = await AsyncStorage.getItem('currentBackground');
        if (storedCurrentBackground !== null) setCurrentBackground(storedCurrentBackground);
      } catch (error) {
        console.error('Error loading game data:', error);
      }
    };
    loadGameData();
  }, []);

  useEffect(() => {
    const baseCards = 12;
    let newCardCount;
    if (subLevel === 1) {
      newCardCount = baseCards; 
    } else {
      newCardCount = baseCards + (subLevel - 1) * 4; 
    }
    console.log(`Level: ${level}, SubLevel: ${subLevel}, CardCount: ${newCardCount}`); 
    setCardCount(newCardCount);
  }, [level, subLevel]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (baseLives < 3) {
        addLife();
      }
    }, 30 * 60 * 1000); 
    return () => clearInterval(intervalId);
  }, [baseLives]);  

  const addLife = async () => {
    setBaseLives((prev) => {
      const newTotal = Math.min(3, prev + 1);
      AsyncStorage.setItem('baseLives', newTotal.toString());
      return newTotal;
    });
  };
  
  const addCoins = async (amount) => {
    setCoins((prev) => {
      const newTotal = prev + amount;
      AsyncStorage.setItem('coins', newTotal.toString());
      return newTotal;
    });
  };

  const removeCoins = async (amount) => {
    setCoins((prev) => {
      const newTotal = Math.max(0, prev - amount);
      AsyncStorage.setItem('coins', newTotal.toString());
      return newTotal;
    });
  };

  const useLife = async () => {
    if (baseLives > 0) {
      setBaseLives((prev) => {
        const newTotal = prev - 1;
        AsyncStorage.setItem('baseLives', newTotal.toString());
        return newTotal;
      });
    }
  };

  const useBonusLife = async () => {
    if (bonusLives > 0) {
      setBonusLives((prev) => {
        const newTotal = prev - 1;
        AsyncStorage.setItem('bonusLives', newTotal.toString());
        return newTotal;
      });
      resetTimer(60); 
      resumeTimer();
    }
  };
  
  const buyLife = async () => {
    if (coins >= 50) {
      await removeCoins(50);
      setBonusLives((prev) => {
        const newTotal = prev + 1;
        AsyncStorage.setItem('bonusLives', newTotal.toString());
        return newTotal;
      });
    }
  };  

  const addExtraTime = async () => {
    if (coins >= 200) {
      await removeCoins(200);
      setExtraTimePurchased((prev) => prev + 1); 
    }
  };
  
  const useExtraTime = () => {
    if (extraTimePurchased > 0 && timer <= 0 && !isExtraTimeActive) {
      setExtraTimer(30); 
      setIsExtraTimeActive(true);
      setExtraTimePurchased((prev) => prev - 1); 
    }
  };
  
  const resetTimer = (time = 60) => {
    setTimer(time);
    setExtraTimer(0);
    setIsExtraTimeActive(false);
    setIsPaused(false);
  };

  const pauseTimer = () => setIsPaused(true);
  const resumeTimer = () => setIsPaused(false);

  const nextSubLevel = async () => {
    if (subLevel < 3) {
      const newSubLevel = subLevel + 1;
      setSubLevel(newSubLevel);
      AsyncStorage.setItem('subLevel', newSubLevel.toString());
  
      const baseCards = 12;
      const extraCards = (newSubLevel - 1) * 4;
      const total = baseCards + extraCards + (level - 1) * 12;
      setCardCount(total);
      resetTimer(60);
    } else if (level < 12) {
      const newLevel = level + 1;
      setLevel(newLevel);
      setMaxLevel((prev) => Math.max(prev, newLevel));
      AsyncStorage.setItem('level', newLevel.toString());
      AsyncStorage.setItem('maxLevel', Math.max(maxLevel, newLevel).toString());
      setSubLevel(1);
      AsyncStorage.setItem('subLevel', '1');
  
      const baseCards = 12;
      const extraCards = 0;
      const total = baseCards + extraCards + (newLevel - 1) * 12;
      setCardCount(total);
      resetTimer(60);
    }
  };

  const setLevelAndSubLevel = async (newLevel, newSubLevel) => {
    setLevel(newLevel);
    setSubLevel(newSubLevel);
    setMaxLevel((prev) => Math.max(prev, newLevel));
    await AsyncStorage.setItem('level', newLevel.toString());
    await AsyncStorage.setItem('subLevel', newSubLevel.toString());
    await AsyncStorage.setItem('maxLevel', Math.max(maxLevel, newLevel).toString());
  
    const baseCards = 12;
    const extraCards = (newSubLevel - 1) * 4;
    const total = baseCards + extraCards; 
    setCardCount(total);
    resetTimer(60);
  };
  
  const buyBackground = async (backgroundId) => {
    const background = availableBackgrounds.find((bg) => bg.id === backgroundId);
    if (!background || purchasedBackgrounds.includes(backgroundId)) return;

    if (coins >= background.price) {
      await removeCoins(background.price);
      setPurchasedBackgrounds((prev) => {
        const newBackgrounds = [...prev, backgroundId];
        AsyncStorage.setItem('purchasedBackgrounds', JSON.stringify(newBackgrounds));
        return newBackgrounds;
      });
    }
  };

  const selectBackground = async (backgroundId) => {
    if (purchasedBackgrounds.includes(backgroundId)) {
      setCurrentBackground(backgroundId);
      await AsyncStorage.setItem('currentBackground', backgroundId);
    }
  };

  const resetProgress = async () => {
    setLevel(1);
    setSubLevel(1);
    setBaseLives(3);
    setCoins(0);
    setTimer(60);
    setIsPaused(false);
    setPurchasedBackgrounds(['default']);
    setCurrentBackground('default');
    setMaxLevel(1);
    await AsyncStorage.multiSet([
      ['level', '1'],
      ['subLevel', '1'],
      ['baseLives', '3'],
      ['bonusLives', '0'],
      ['coins', '0'],
      ['purchasedBackgrounds', JSON.stringify(['default'])],
      ['currentBackground', 'default'],
      ['maxLevel', '1'],
    ]);
  };

  return (
    <GameContext.Provider
      value={{
        coins,
        addCoins,
        removeCoins,
        baseLives,
        bonusLives,
        useLife,
        useBonusLife,
        buyLife,
        timer,
        setTimer,
        extraTimer,
        setExtraTimer, 
        isExtraTimeActive, 
        extraTimePurchased,
        resetTimer,
        pauseTimer,
        isPaused,
        resumeTimer,
        addExtraTime,
        useExtraTime,
        level,
        subLevel,
        nextSubLevel,
        cardCount,
        availableBackgrounds,
        purchasedBackgrounds,
        currentBackground,
        buyBackground,
        selectBackground,
        resetProgress,
        addLife,
        setSubLevel,
        setIsExtraTimeActive,
        setLevelAndSubLevel,
        maxLevel
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);