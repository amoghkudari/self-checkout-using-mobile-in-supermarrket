import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";

const horrorMoods = [
  { id: "1", name: "Thrilling", emoji: "😱", color: "#FF4C4C" },
  { id: "2", name: "Suspense", emoji: "👀", color: "#9B59B6" },
  { id: "3", name: "Dark", emoji:"🌒", color: "#34495E" },
  { id: "4", name: "Supernatural", emoji: "👻", color: "#00C9A7" }
];


export default function HorrorMood({ navigation }) {

  const renderMood = ({ item }) => (
    <TouchableOpacity
    onPress={() =>
      navigation.navigate("MovieList", {
        genre: "Horror",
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
    <View style={{ flex: 1, 
      backgroundColor: "#0f1226", 
       paddingHorizontal:15,
       paddingTop:30
        }}>

      <Text
        style={{
          color: "white",
          fontSize: 30,
          fontWeight: "bold",
          marginBottom:5,
        }}
      >
        Choose Horror Mood
      </Text>


 <Text style={{
          color: "#9aa0c3",
          fontSize: 15,
          marginBottom:30,
          paddingTop:5,
          paddingStart:15
        }}
      >
        Pick the fear experience you want.
      </Text>

      <FlatList
        data={horrorMoods}
        renderItem={renderMood}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
}