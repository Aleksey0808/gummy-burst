import React from 'react';
import { TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useGame } from '../context/GameContext';

const Card = ({ isFlipped, fruitImage, onPress }) => {
    const { isPaused } = useGame();
  return (
    <TouchableOpacity 
    disabled={isPaused}
    style={styles.card} 
    onPress={onPress}>
      <Image
        source={isFlipped ? fruitImage : require('../../assets/game/default.png')}
        style={styles.image}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 69,
    height: 69,
    marginHorizontal: 10,
    marginVertical: 10,
  },
  image: {
    width: 69,
    height: 69,
    resizeMode: 'contain',
  },
});

export default Card;
