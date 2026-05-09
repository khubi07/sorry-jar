import { router } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

export default function CreateJarScreen() {
  const [selectedTheme, setSelectedTheme] = useState("Classic");
  const [conditions, setConditions] = useState([
  { count: "10", reward: "Movie 🍿" },
  { count: "20", reward: "Dinner 🍝" },
  { count: "30", reward: "Shopping 🛍️" },
]);
  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#F8EFD4",
      }}
      contentContainerStyle={{
        padding: 24,
      }}
    >
      <Pressable
        onPress={() => router.back()}
        style={{
          marginTop: 20,
          marginBottom: 30,
          alignSelf: "flex-start",
        }}
      >
        <Text
          style={{
            fontSize: 18,
            color: "#5C4033",
            fontWeight: "600",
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
          marginTop: 40,
          marginBottom: 10,
        }}
      >
        Create Your Jar 🫙
      </Text>

      <Text
        style={{
          fontSize: 18,
          color: "#7A5C4D",
          marginBottom: 30,
        }}
      >
        Customize your apology jar.
      </Text>

      {/* Jar Themes */}
      <Text
        style={{
          fontSize: 22,
          fontWeight: "600",
          color: "#5C4033",
          marginBottom: 16,
        }}
      >
        Choose Jar Theme
      </Text>

      <View
          style={{
            flexDirection: "row",
            gap: 16,
            marginBottom: 40,
          }}
        >
          {[
            { emoji: "🫙", name: "Classic" },
            { emoji: "🐥", name: "Chick" },
          ].map((theme) => (
            <Pressable
              key={theme.name}
              onPress={() => setSelectedTheme(theme.name)}
              style={{
                backgroundColor:
                  selectedTheme === theme.name
                    ? "#FFD54F"
                    : "#FFF8E7",

                padding: 20,
                borderRadius: 24,
                alignItems: "center",
                flex: 1,

                borderWidth: 3,
                borderColor:
                  selectedTheme === theme.name
                    ? "#5C4033"
                    : "transparent",
              }}
            >
              <Text style={{ fontSize: 40 }}>
                {theme.emoji}
              </Text>

              <Text
                style={{
                  marginTop: 10,
                  color: "#5C4033",
                  fontWeight: "600",
                }}
              >
                {theme.name}
              </Text>
            </Pressable>
          ))}
      </View>

      {/* Conditions */}
      <Text
        style={{
          fontSize: 22,
          fontWeight: "600",
          color: "#5C4033",
          marginBottom: 16,
        }}
      >
        Conditions
      </Text>

      {/* Condition Cards */}
      {conditions.map((item, index) => (
        <View
          key={index}
          style={{
            backgroundColor: "#FFF8E7",
            padding: 18,
            borderRadius: 20,
            marginBottom: 14,
          }}
        >
          <Text
            style={{
              color: "#5C4033",
              marginBottom: 8,
              fontWeight: "600",
            }}
          >
            Sorry Count
          </Text>

          <TextInput
            value={item.count}
            keyboardType="numeric"
            onChangeText={(text) => {
              const updated = [...conditions];
              updated[index].count = text;
              setConditions(updated);
            }}
            style={{
              backgroundColor: "#FFFFFF",
              padding: 12,
              borderRadius: 12,
              marginBottom: 14,
            }}
          />

          <Text
            style={{
              color: "#5C4033",
              marginBottom: 8,
              fontWeight: "600",
            }}
          >
            Reward
          </Text>

          <TextInput
            value={item.reward}
            onChangeText={(text) => {
              const updated = [...conditions];
              updated[index].reward = text;
              setConditions(updated);
            }}
            style={{
              backgroundColor: "#FFFFFF",
              padding: 12,
              borderRadius: 12,
            }}
          />
        </View>
      ))}

      {/* Create Button */}
      <Pressable
      onPress={() => router.push("/jar")}
        style={{
          backgroundColor: "#FFD54F",
          paddingVertical: 18,
          borderRadius: 22,
          alignItems: "center",
          marginTop: 30,
          marginBottom: 40,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            color: "#5C4033",
          }}
        >
          Create Jar
        </Text>
      </Pressable>
    </ScrollView>
  );
}