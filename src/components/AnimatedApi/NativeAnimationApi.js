import { useEffect, useRef } from 'react';
import { View, Animated, useAnimatedValue, StyleSheet } from 'react-native';
import { NativeEventsManager } from 'react-native-reanimated';

export const NativeAnimationApiX = () => {
  //   old way before new
  // const position = useRef(new Animated.Value(<initial value>.current))

  // now we simply use (useAnimatedValue<iniital value>) // on backend it works the same

  const position = useAnimatedValue(0);

  const startAnimation = () => {
    Animated.timing(position, {
      toValue: 150,
      duration: 2000,
    }).start(() => {
      Animated.timing(position, {
        toValue: 0,
        duration: 2000,
      }).start();
    });
  };

  useEffect(() => {
    startAnimation();
  }, []);

  return <Animated.View style={[{ marginLeft: position }, styles.box]} />;
};

export const NativeAnimationApiXY = () => {
  //   old way before new
  // const position = useRef(new Animated.Value(<initial value>.current))

  // now we simply use (useAnimatedValue<iniital value>) // on backend it works the same

  //   const position = useAnimatedValue(0);

  //  for xy animation
  const xyValue = useRef(new Animated.ValueXY({ x: 10, y: 20 })).current;
  const opacity = useRef(new Animated.Value(0.5)).current;

  //   const startXYAnimation = () => {
  //     Animated.timing(xyValue, {
  //       toValue: { x: 100, y: 110 },
  //       duration: 2000,
  //       useNativeDriver: true, // use UI thread instead of JS thread
  //     }).start();
  //   };

  const oscillationAnimation = () => {
    Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(xyValue, {
            toValue: { x: 100, y: 110 },
            duration: 500,
            useNativeDriver: true, // use UI thread instead of JS thread
          }),

          Animated.timing(xyValue, {
            toValue: { x: 10, y: 20 },
            duration: 500,
            useNativeDriver: true, // use UI thread instead of JS thread
          }),
        ]),

        Animated.sequence([
          Animated.timing(opacity, {
            toValue: 0.2,
            duration: 500,
            useNativeDriver: true, // use UI thread instead of JS thread
          }),

          Animated.timing(opacity, {
            toValue: 0.5,
            duration: 500,
            useNativeDriver: true, // use UI thread instead of JS thread
          }),
        ]),
      ]),
      //   { iterations: 3 },
    ).start();
  };

  useEffect(() => {
    // startXYAnimation();
    oscillationAnimation();
  }, []);

  return (
    <Animated.View
      style={[
        styles.box,
        {
          opacity,
          transform: [{ translateX: xyValue.x }, { translateY: xyValue.y }],
        },
      ]}
    />
  ); // getLayout(): converts {x, y} into  {left, top}
};

const styles = StyleSheet.create({
  box: {
    width: 100,
    height: 100,
    backgroundColor: 'red',
  },
});
