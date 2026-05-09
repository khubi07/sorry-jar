import { router } from "expo-router";
import { useState } from "react";
import {
    Modal,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from "react-native-reanimated";


export default function JarScreen() {
    const [modalVisible, setModalVisible] = useState(false);
    const [reason, setReason] = useState("");
    const chitY = useSharedValue(-300);
    const chitStyle = useAnimatedStyle(() => {
    return {
        transform: [
        {
            translateY: chitY.value,
        },
        ],
    };
    });
  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#F8EFD4",
      }}
      contentContainerStyle={{
        padding: 24,
        alignItems: "center",
      }}
    >
      {/* Back */}
      <Pressable
        onPress={() => router.back()}
        style={{
          alignSelf: "flex-start",
          marginTop: 20,
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            color: "#5C4033",
          }}
        >
          ← Back
        </Text>
      </Pressable>

      {/* Heading */}
      <Text
        style={{
          fontSize: 32,
          fontWeight: "bold",
          color: "#5C4033",
          marginBottom: 30,
        }}
      >
        Your Sorry Jar 🫙
      </Text>

      <Animated.View
        style={[
            {
            width: 80,
            height: 50,
            backgroundColor: "#FFF8E7",
            borderRadius: 12,
            position: "absolute",
            top: 120,
            zIndex: 10,
            },
            chitStyle,
        ]}
        >
        <Text
            style={{
            textAlign: "center",
            marginTop: 14,
            color: "#5C4033",
            fontWeight: "600",
            }}
        >
            Sorry
        </Text>
      </Animated.View>

      {/* Jar */}
      <View
        style={{
          width: 220,
          height: 280,
          backgroundColor: "#FFF8E7",
          borderRadius: 40,
          borderWidth: 6,
          borderColor: "#D9C7A0",
          justifyContent: "flex-end",
          alignItems: "center",
          overflow: "hidden",
          marginBottom: 30,
        }}
      >
        {/* Jar Fill */}
        <View
          style={{
            width: "100%",
            height: "35%",
            backgroundColor: "#FFD54F",
            opacity: 0.5,
          }}
        />

        {/* Count */}
        <Text
          style={{
            position: "absolute",
            fontSize: 28,
            fontWeight: "bold",
            color: "#5C4033",
          }}
        >
          7
        </Text>
      </View>

      {/* Conditions */}
      <View
        style={{
          width: "100%",
          backgroundColor: "#FFF8E7",
          padding: 22,
          borderRadius: 24,
          marginBottom: 30,
        }}
      >
        <Text
          style={{
            fontSize: 22,
            fontWeight: "700",
            color: "#5C4033",
            marginBottom: 18,
          }}
        >
          Conditions
        </Text>

        {[
          "10 → Movie 🍿",
          "20 → Dinner 🍝",
          "30 → Shopping 🛍️",
        ].map((item, index) => (
          <Text
            key={index}
            style={{
              fontSize: 18,
              color: "#7A5C4D",
              marginBottom: 12,
            }}
          >
            {item}
          </Text>
        ))}
      </View>

      {/* Add Chit Button */}
      <Pressable
      onPress={() => setModalVisible(true)}
        style={{
          backgroundColor: "#FFD54F",
          paddingVertical: 18,
          paddingHorizontal: 40,
          borderRadius: 24,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            color: "#5C4033",
          }}
        >
          Make a Chit ✍️
        </Text>
      </Pressable>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        >
        <View
            style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.3)",
            justifyContent: "center",
            padding: 24,
            }}
        >
            <View
            style={{
                backgroundColor: "#FFF8E7",
                borderRadius: 30,
                padding: 24,
            }}
            >
            <Text
                style={{
                fontSize: 28,
                fontWeight: "bold",
                color: "#5C4033",
                marginBottom: 20,
                }}
            >
                Make a Chit ✍️
            </Text>

            <Text
                style={{
                color: "#7A5C4D",
                marginBottom: 8,
                }}
            >
                Reason
            </Text>

            <TextInput
                placeholder="Why are you sorry?"
                value={reason}
                onChangeText={setReason}
                multiline
                style={{
                backgroundColor: "#FFFFFF",
                minHeight: 120,
                borderRadius: 20,
                padding: 16,
                textAlignVertical: "top",
                marginBottom: 20,
                }}
            />

            <Text
                style={{
                color: "#7A5C4D",
                marginBottom: 30,
                }}
            >
                {new Date().toLocaleString()}
            </Text>

            <Pressable
                onPress={() => {
                setModalVisible(false);

                setTimeout(() => {
                    chitY.value = withTiming(250, {
                    duration: 2200,
                    });
                }, 250);

                setTimeout(() => {
                    chitY.value = -300;
                }, 3000);
                }}
                style={{
                backgroundColor: "#FFD54F",
                paddingVertical: 18,
                borderRadius: 20,
                alignItems: "center",
                }}
            >
                <Text
                style={{
                    fontSize: 18,
                    fontWeight: "bold",
                    color: "#5C4033",
                }}
                >
                Put in Jar 🫙
                </Text>
            </Pressable>
            </View>
        </View>
      </Modal>
    </ScrollView>
  );
}