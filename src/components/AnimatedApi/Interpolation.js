import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
  useAnimatedValue,
} from 'react-native';
import { s, vs } from 'react-native-size-matters';

import { useEffect } from 'react';

export default function Interpolation() {
  //   const fadeAnim = useRef(new Animated.Value(0)).current;

  const position = useAnimatedValue(0);

  const startInterpolation = () => {
    Animated.timing(position, {
      toValue: 10,
      duration: 2000,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    startInterpolation();
  }, []);

  return (
    <Animated.View
      style={[
        styles.card,
        {
          transform: [
            {
              translateX: position.interpolate({
                inputRange: [0, 10],
                outputRange: [20, 200],
                // extrapolate: '',
              }),
            },
          ],
        },
      ]}
    >
      <Text>Card</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 50,
    width: 50,
    backgroundColor: 'yellow',
  },
});
