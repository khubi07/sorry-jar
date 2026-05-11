import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  Share,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";


export default function JarScreen() {
    const [modalVisible, setModalVisible] = useState(false);
    const [reason, setReason] = useState("");
    const [chits, setChits] = useState<
      { reason: string; time: string }[]
    >([]);
    const chitY = useSharedValue(-300);
    const fillHeight = useSharedValue(0);
    const chitStyle = useAnimatedStyle(() => {
      return {
        transform: [
          {
            translateY: chitY.value,
          },
        ],
      };
    });

    const fillStyle = useAnimatedStyle(() => {
      return {
        height: `${fillHeight.value}%`,
      };
    });

    useEffect(() => {
      saveChits();
    }, [chits]);

    useEffect(() => {
      loadChits();
    }, []);

    const saveChits = async () => {
      try {
        await AsyncStorage.setItem(
          "SORRY_CHITS",
          JSON.stringify(chits)
        );
      } catch (error) {
        console.log("Error saving chits", error);
      }
    };

    const loadChits = async () => {
      try {
        const savedChits = await AsyncStorage.getItem(
          "SORRY_CHITS"
        );

        if (savedChits !== null) {
          setChits(JSON.parse(savedChits));

          fillHeight.value = Math.min(
            JSON.parse(savedChits).length * 10,
            100
          );
        }
      } catch (error) {
        console.log("Error loading chits", error);
      }
    };

    const shareJar = async () => {
      try {
        await Share.share({
          message:
            `🫙 Apology Jar\n\n` +
            `Current Apology Count: ${chits.length}\n\n` +
            `Can you survive the jar? 👀`,
        });
      } catch (error) {
        console.log("Error sharing", error);
      }
    };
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
          width: 230,
          height: 300,

          backgroundColor: "rgba(255,255,255,0.25)",

          borderRadius: 50,

          borderWidth: 5,
          borderColor: "rgba(255,255,255,0.5)",

          justifyContent: "flex-end",
          alignItems: "center",

          overflow: "hidden",

          marginBottom: 40,

          shadowColor: "#000",
          shadowOpacity: 0.12,
          shadowRadius: 20,
          shadowOffset: {
            width: 0,
            height: 8,
          },

          elevation: 8,
        }}
      >
        {/* Jar Fill */}   
        <Animated.View
        style={[
          {
            width: "100%",
            backgroundColor: "#FFD54F",
            opacity: 0.5,
          },
          fillStyle,
        ]}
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
          {chits.length}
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
          Chit History 📜
        </Text>

        {chits.length === 0 ? (
          <Text
            style={{
              color: "#7A5C4D",
            }}
          >
            No chits yet.
          </Text>
        ) : (
          chits
            .slice()
            .reverse()
            .map((item, index) => (
              <View
                key={index}
                style={{
                  backgroundColor: "#FFFFFF",
                  padding: 16,
                  borderRadius: 18,
                  marginBottom: 14,
                }}
              >
                <Text
                  style={{
                    fontSize: 16,
                    color: "#5C4033",
                    marginBottom: 8,
                  }}
                >
                  {item.reason}
                </Text>

                <Text
                  style={{
                    fontSize: 13,
                    color: "#9A8478",
                  }}
                >
                  {item.time}
                </Text>
              </View>
            ))
        )}
      </View>
            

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

      <Pressable
        onPress={shareJar}
        style={{
          marginTop: 16,
          backgroundColor: "#FFF8E7",
          paddingVertical: 16,
          paddingHorizontal: 40,
          borderRadius: 24,
          borderWidth: 2,
          borderColor: "#FFD54F",
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            color: "#5C4033",
          }}
        >
          Share Jar 📤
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
                placeholder="Reason of being sorry?"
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
                  if (reason.trim() === "") return;

                  setChits([
                    ...chits,
                    {
                      reason,
                      time: new Date().toLocaleString(),
                    },
                  ]);
                  if (chits.length + 1 >= 30) {
                    Alert.alert(
                      "Jar Full! 🎉",
                      "Time for Shopping 🛍️"
                    );
                  }

                  fillHeight.value = withTiming(
                    Math.min((chits.length + 1) * 10, 100),
                    {
                      duration: 1200,
                    }
                  );
                  setReason("");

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