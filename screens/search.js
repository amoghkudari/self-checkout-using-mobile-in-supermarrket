import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator
} from "react-native";

const API_KEY = "3a718a2c52d70b1de883b0094011cf48";

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchMovies = async (text) => {
    setQuery(text);

    if (text.length < 2) {
      setResults([]);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/multi?api_key=${API_KEY}&query=${text}`
      );

      const data = await response.json();
      
      // ✅ filter only movie + tv
      const filtered = data.results.filter(
        (item) =>
          (item.media_type === "movie" || item.media_type === "tv") &&
          item.poster_path
      );

      setResults(filtered);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => {
     const title = item.title || item.name;
    const date = item.release_date || item.first_air_date;
    

    return (
      <TouchableOpacity
        onPress={() =>
          navigation.navigate("MovieDetails", {
            movieId: item.id,
            type: item.media_type
          })
        }
        style={{
          flexDirection: "row",
          marginBottom: 15,
          backgroundColor: "#1a1f35",
          borderRadius: 12,
          overflow: "hidden"
        }}
      >
        <Image
          source={{
            uri: `https://image.tmdb.org/t/p/w500${item.poster_path}`
          }}
          style={{ width: 90, height: 130 }}
        />

        <View style={{ padding: 10, flex: 1 }}>
          <Text style={{ color: "white", fontSize: 16, fontWeight: "bold" }}>
            {title}
          </Text>

            {/* TYPE BADGE */}
          <Text style={{ color: "#9aa0c3", fontSize: 12 }}>
            {item.media_type === "tv" ? "📺 TV Show" : "🎬 Movie"}
          </Text>

          <Text style={{ color: "#FFD700", marginTop: 5 }}>
            ⭐ {item.vote_average}
          </Text>

           {/* DATE */}
          <Text style={{ color: "#9aa0c3", fontSize: 12 }}>
            {date}
          </Text>

          <Text numberOfLines={2} style={{ color: "#9aa0c3", marginTop: 5 }}>
            {item.overview}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#0f1226", padding: 15 }}>
      
      <TextInput
       placeholder="Search movies & TV shows..."
        placeholderTextColor="#888"
        value={query}
        onChangeText={searchMovies}
        style={{
          backgroundColor: "#1a1f35",
          color: "white",
          padding: 12,
          borderRadius: 10,
          marginBottom: 15
        }}
      />

      {loading ? (
        <ActivityIndicator color="white" />
      ) : (
        <FlatList
          data={results}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
           showsVerticalScrollIndicator={false}
        />
      )}

    </View>
  );
}