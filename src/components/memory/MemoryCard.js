import {
  Pressable,
  Image,
  StyleSheet,
  Animated,
  useAnimatedValue,
  Easing,
  useWindowDimensions,
} from 'react-native';
import { s, vs } from 'react-native-size-matters';
import { useState, useRef, useEffect } from 'react';

export default function MemoryCard({ data, isFlipped, handlePress }) {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  const animatedValue = useAnimatedValue(0);

  const frontInterpolate = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  const backInterpolate = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const frontAnimationStyle = {
    transform: [{ perspective: 1000 }, { rotateY: frontInterpolate }],
  };

  const backAnimationStyle = {
    transform: [{ perspective: 1000 }, { rotateY: backInterpolate }],
  };

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isFlipped ? 1 : 0,
      duration: 600,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, [isFlipped]);

  return (
    <Pressable
      onPress={handlePress}
      style={[styles.card, { aspectRatio: isLandscape ? 0.95 : 0.85 }]}
    >
      {/* front side */}
      <Animated.View
        style={[styles.face, frontAnimationStyle, styles.frontFace]}
      >
        <Image
          style={styles.cardImage}
          source={data.image}
          resizeMode="cover"
        />
      </Animated.View>

      {/* back side */}
      <Animated.View style={[styles.face, backAnimationStyle, styles.backFace]}>
        <Image
          style={styles.cardImage}
          resizeMode="cover"
          source={require('../../assets/backgrounds/card-back.png')}
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    aspectRatio: 0.85,
    // backgroundColor: '#FFFFFF',
    borderRadius: s(8),
    // alignItems: 'center',
    // justifyContent: 'center',
    position: 'relative',
    // overflow: 'hidden',
  },

  face: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    ...StyleSheet.absoluteFillObject,
    backfaceVisibility: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: s(8),
  },
  frontFace: {
    backgroundColor: '#FFFFFF',
    zIndex: 1,
  },
  backFace: {
    backgroundColor: '#673AB7',
    zIndex: 2,
  },

  cardImage: {
    width: '100%',
    height: '100%',
    borderRadius: s(8),
  },
});
