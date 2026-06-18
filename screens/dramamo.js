import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";

const dramaMoods = [
  { id: "1", name: "Emotional", emoji: "😢", color: "#FF6B6B" },
  { id: "2", name: "Inspirational", emoji: "🌟", color: "#FFD93D" },
  { id: "3", name: "Family", emoji: "❤️", color: "#6BCB77" },
  { id: "4", name: "Life Stories", emoji: "🎭", color: "#4D96FF" }
];

export default function DramaMood({ navigation }) {

  const renderMood = ({ item }) => (
    <TouchableOpacity
    onPress={() =>
      navigation.navigate("MovieList", {
        genre: "Drama",
        mood: item.name
      })
    }
      style={{
        backgroundColor: "#1a1f35",
        width: "48%",
        height:200,
        padding: 5,
        marginBottom: 40,
        borderRadius: 20,
        alignItems: "center",
        justifyContent:"center",
        borderWidth:2,
        borderColor:item.color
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
        Choose Drama Mood
      </Text>


 <Text style={{
          color: "#9aa0c3",
          fontSize: 15,
          marginBottom:30,
          paddingTop:5,
          paddingStart:15
        }}
      >
        Pick the emotional journey you want.
      </Text>

      <FlatList
        data={dramaMoods}
        renderItem={renderMood}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
}