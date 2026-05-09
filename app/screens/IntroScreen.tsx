import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import Animated, {
    FadeIn,
    FadeInDown,
} from "react-native-reanimated";

import { router } from "expo-router";
import { COLORS } from "../theme/color";

export default function IntroScreen() {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setBlink(true);

      setTimeout(() => {
        setBlink(false);
      }, 150);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: COLORS.background,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
      }}
    >
      {/* Chick */}
      <Animated.Text
        entering={FadeInDown.duration(800)}
        style={{
          fontSize: 90,
          marginBottom: 10,
        }}
      >
        🐥
      </Animated.Text>

      {/* Speech Bubble */}
      <Animated.View
        entering={FadeIn.delay(500).duration(800)}
        style={{
          backgroundColor: "#FFF8E7",
          paddingVertical: 18,
          paddingHorizontal: 22,
          borderRadius: 24,
          maxWidth: 300,
          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 10,
          elevation: 4,
          marginBottom: 40,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            color: COLORS.brown,
            textAlign: "center",
            lineHeight: 28,
          }}
        >
          Don’t know what to do with sorry?{"\n"}
          Just put them in a jar.
        </Text>
      </Animated.View>

      {/* Button */}
      <Pressable
        onPress={() => router.push("/create-jar")}
        style={{
          backgroundColor: COLORS.primary,
          paddingVertical: 14,
          paddingHorizontal: 36,
          borderRadius: 20,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            color: COLORS.brown,
          }}
        >
          Start
        </Text>
      </Pressable>
    </View>
  );
}