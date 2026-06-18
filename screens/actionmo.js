import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";

const actionMoods = [
  { id: "1", name: "Intense", emoji: "🔥", color: "#ff5a5f" },
  { id: "2", name: "Explosive", emoji: "💥", color: "#ff8c42" },
  { id: "3", name: "Adventure", emoji: "🎯", color: "#4ecdc4" },
  { id: "4", name: "Fast-Paced", emoji: "⚡", color: "#ffd93d" }

];

export default function ActionMood({ navigation }) {

  const renderMood = ({ item }) => (
    <TouchableOpacity
  onPress={() =>
 navigation.navigate("MovieList", {
   genre: "Action",
   mood: item.name
 })
}
      style={{
        backgroundColor: "#1a1f35",
        width: "48%",
        height:200,
        padding: 10,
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
          fontSize: 32,
          fontWeight: "bold",
          marginBottom:5,
          textAlign:"center"
        }}
      >
        Choose Action Mood
      </Text>


 <Text style={{
          color: "#9aa0c3",
          fontSize: 15,
          marginBottom:30,
          paddingTop:5,
          paddingStart:15
        }}
      >
        Pick a vibe and discover action movies.
      </Text>

      <FlatList
        data={actionMoods}
        renderItem={renderMood}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
}