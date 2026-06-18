import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator
} from "react-native";

const API_KEY = "3a718a2c52d70b1de883b0094011cf48";

export default function MovieList({ route,navigation }) {
  const { genre, mood } = route.params;

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const api =
    `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}`;

  const getUrl = () => {

    /* ACTION */
    if (genre === "Action") {
      if (mood === "Intense") return api + "&with_genres=28,53";
      if (mood === "Explosive") return api + "&with_genres=28";
      if (mood === "Adventure") return api + "&with_genres=28,12";
      if (mood === "Fast-Paced") return api + "&with_genres=28,80";
    }

    /* COMEDY */
    if (genre === "Comedy") {
      if (mood === "Laugh Out Loud") return api + "&with_genres=35";
      if (mood === "Feel Good") return api + "&with_genres=35,10751";
      if (mood === "Rom-Com") return api + "&with_genres=35,10749";
      if (mood === "Goofy") return api + "&with_genres=35,12";
    }

    /* DRAMA */
    if (genre === "Drama") {
      if (mood === "Emotional") return api + "&with_genres=18";
      if (mood === "Inspirational") return api + "&with_genres=18";
      if (mood === "Family") return api + "&with_genres=18,10751";
      if (mood === "Life Stories") return api + "&with_genres=18,36";
    }

    /* HORROR */
    if (genre === "Horror") {
      if (mood === "Thrilling") return api + "&with_genres=27,53";
      if (mood === "Suspense") return api + "&with_genres=27,9648";
      if (mood === "Dark") return api + "&with_genres=27";
      if (mood === "Supernatural") return api + "&with_genres=27,14";
    }

    /* ROMANCE */
    if (genre === "Romance") {
      if (mood === "Romantic") return api + "&with_genres=10749";
      if (mood === "Cute") return api + "&with_genres=10749,35";
      if (mood === "Emotional") return api + "&with_genres=10749,18";
      if (mood === "Heartbreak") return api + "&with_genres=18,10749";
    }

    /* SCI-FI */
    if (genre === "Sci-Fi") {
      if (mood === "Adventure") return api + "&with_genres=878,12";
      if (mood === "Future") return api + "&with_genres=878";
      if (mood === "Space") return api + "&with_genres=878,12";
      if (mood === "Mystery") return api + "&with_genres=878,53";
    }

    /* THRILLER */
    if (genre === "Thriller") {
      if (mood === "Suspense") return api + "&with_genres=53";
      if (mood === "Mystery") return api + "&with_genres=53,9648";
      if (mood === "Dark") return api + "&with_genres=53,27";
      if (mood === "Mind Game") return api + "&with_genres=53,9648";
    }

    /* ADVENTURE */
    if (genre === "Adventure") {
      if (mood === "Journey") return api + "&with_genres=12";
      if (mood === "Treasure") return api + "&with_genres=12,14";
      if (mood === "Wild") return api + "&with_genres=12,28";
      if (mood === "Epic") return api + "&with_genres=12,14";
    }

    return api;
  };

  const fetchMovies = async () => {
    try {
      const response = await fetch(getUrl());
      const data = await response.json();
      setMovies(data.results);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const renderMovie = ({ item }) => (
    <TouchableOpacity
    onPress={() =>
    navigation.navigate("MovieDetails", {
      movieId: item.id
    })
  }
      style={{
        flexDirection: "row",
        backgroundColor: "#1a1f35",
        borderRadius: 15,
        marginBottom: 15,
        overflow: "hidden"
      }}
    >
      <Image
        source={{
          uri: `https://image.tmdb.org/t/p/w500${item.poster_path}`
        }}
        style={{
          width: 100,
          height: 145
        }}
      />

      <View style={{ flex: 1, padding: 10 }}>
        <Text
          style={{
            color: "white",
            fontSize: 17,
            fontWeight: "bold"
          }}
        >
          {item.title}
        </Text>

        <Text style={{ color: "#FFD700", marginTop: 5 }}>
          ⭐ {item.vote_average}
        </Text>

        <Text
          numberOfLines={3}
          style={{
            color: "#9aa0c3",
            marginTop: 8
          }}
        >
          {item.overview}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#0f1226",
        padding: 15
      }}
    >
      <Text
        style={{
          color: "white",
          fontSize: 28,
          fontWeight: "bold"
        }}
      >
        {genre} Movies
      </Text>

      <Text
        style={{
          color: "#9aa0c3",
          marginBottom: 20
        }}
      >
        Mood: {mood}
      </Text>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="white"
          style={{ marginTop: 50 }}
        />
      ) : (
        <FlatList
          data={movies}
          renderItem={renderMovie}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}