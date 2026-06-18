import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";

const sciFiMoods = [
  { id: "1", name: "Adventure", emoji: "🚀", color: "#4D96FF" },
  { id: "2", name: "Future", emoji: "🤖", color: "#00C9A7" },
  { id: "3", name: "Space", emoji: "🪐", color: "#9B5DE5" },
  { id: "4", name: "Mystery", emoji: "👽", color: "#FFD93D" }
];

export default function SciFiMood({ navigation }) {

  const renderMood = ({ item }) => (
    <TouchableOpacity
    onPress={() =>
      navigation.navigate("MovieList", {
        genre: "Sci-Fi",
        mood: item.name
      })
    }
      style={{
        backgroundColor: "#1a1f35",
        width: "48%",
        height: 200,
        padding: 5,
        marginBottom: 40,
        borderRadius: 20,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 2,
        borderColor: item.color
      }}
    >

      <Text style={{ fontSize: 40 }}>
        {item.emoji}
      </Text>

      <Text
        style={{
          color: "white",
          fontSize: 18,
          marginTop: 12,
          fontWeight: "700"
        }}
      >
        {item.name}
      </Text>

    </TouchableOpacity>
  );

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#0f1226",
        paddingHorizontal: 15,
        paddingTop: 30
      }}
    >

      <Text
        style={{
          color: "white",
          fontSize: 30,
          fontWeight: "bold",
          marginBottom: 5
        }}
      >
        Choose Sci-Fi Mood
      </Text>

      <Text
        style={{
          color: "#9aa0c3",
          fontSize: 15,
          marginBottom: 30,
          paddingTop: 5,
          paddingStart: 15
        }}
      >
        Pick the futuristic adventure you want.
      </Text>

      <FlatList
        data={sciFiMoods}
        renderItem={renderMood}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
}