import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";

const adventureMoods = [
  { id: "1", name: "Journey", emoji: "🗺️", color: "#4D96FF" },
  { id: "2", name: "Treasure", emoji: "💎", color: "#FFD93D" },
  { id: "3", name: "Wild", emoji: "🌴", color: "#6BCB77" },
  { id: "4", name: "Epic", emoji: "⚔️", color: "#FF6B6B" }
];

export default function AdventureMood({ navigation }) {

  const renderMood = ({ item }) => (
    <TouchableOpacity
    onPress={() =>
      navigation.navigate("MovieList", {
        genre: "Adventure",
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
        Choose Adventure Mood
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
        Pick the journey you want.
      </Text>

      <FlatList
        data={adventureMoods}
        renderItem={renderMood}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
}