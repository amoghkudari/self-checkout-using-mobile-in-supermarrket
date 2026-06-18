import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";

const romanceMoods = [
  { id: "1", name: "Romantic", emoji: "❤️", color: "#FF4D6D" },
  { id: "2", name: "Cute", emoji: "🥰", color: "#FF8FA3" },
  { id: "3", name: "Emotional", emoji: "💌", color: "#C77DFF" },
  { id: "4", name: "Heartbreak", emoji: "💔", color: "#6A4C93" }
];

export default function RomanceMood({ navigation }) {

  const renderMood = ({ item }) => (
    <TouchableOpacity
    onPress={() =>
      navigation.navigate("MovieList", {
        genre: "Romance",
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
        Choose Romance Mood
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
        Pick the love story you want.
      </Text>

      <FlatList
        data={romanceMoods}
        renderItem={renderMood}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
}