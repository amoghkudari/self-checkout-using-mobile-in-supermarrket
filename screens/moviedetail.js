import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ActivityIndicator,
  ScrollView,
  FlatList,
  TouchableOpacity
} from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";

const API_KEY = "3a718a2c52d70b1de883b0094011cf48";

export default function MovieDetails({ route,navigation }) {
  const { movieId,type} = route.params;

  const [movie, setMovie] = useState(null);
  const base = type === "tv" ? "tv" : "movie";
  const [trailerKey, setTrailerKey] = useState(null);
  const [similarMovies, setSimilarMovies] = useState([]);
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDetails = async () => {
  try {
    const [res1, res2, res3, res4] = await Promise.all([
      fetch(`https://api.themoviedb.org/3/${base}/${movieId}?api_key=${API_KEY}`),
      fetch(`https://api.themoviedb.org/3/${base}/${movieId}/videos?api_key=${API_KEY}`),
      fetch(`https://api.themoviedb.org/3/${base}/${movieId}/similar?api_key=${API_KEY}`),
      fetch(`https://api.themoviedb.org/3/${base}/${movieId}/credits?api_key=${API_KEY}`)
    ]);

    const data1 = await res1.json();
    const data2 = await res2.json();
    const data3 = await res3.json();
    const data4 = await res4.json();

    setMovie(data1);

    // 🎥 Trailer
    const video = data2.results.find(
      (vid) =>
        vid.site === "YouTube" &&
        (vid.type === "Trailer" || vid.type === "Teaser")
    );
    if (video) setTrailerKey(video.key);

    // ⭐ Similar
    setSimilarMovies(data3.results || []);

    // 👥 Cast
    setCast(data4.cast.slice(0, 10));

    setLoading(false);

  } catch (error) {
    console.log(error);
    setLoading(false);
  }
};

  useEffect(() => {
    fetchDetails();
  }, []);

  if (loading) {
    return (
      <ActivityIndicator
        size="large"
        color="white"
        style={{ marginTop: 100 }}
      />
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#0f1226" }}>

           {/* 🎥 TRAILER */}
      {trailerKey ? (
        <YoutubePlayer
          height={230}
          play={true}   // 🔥 AUTOPLAY
          videoId={trailerKey}
        />
      ) : (
      
      <Image
        source={{
          uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        }}
        style={{ width: "100%", height: 400 }}
      />
      )}

      <View style={{ padding: 15 }}>
        <Text style={{ color: "white", fontSize: 26, fontWeight: "bold" }}>
          {movie.title || movie.name}
        </Text>

        <Text style={{ color: "#FFD700", marginTop: 10 }}>
          ⭐ {movie.vote_average}
        </Text>

        <Text style={{ color: "#9aa0c3", marginTop: 10 }}>
          Release Date: {movie.release_date || movie.first_air_date}
        </Text>

        <Text style={{ color: "white", marginTop: 15, fontSize: 16 }}>
          {movie.overview}
        </Text>
         
          {/* ⭐ Similar Movies */}
        <Text
          style={{
            color: "white",
            fontSize: 20,
            marginTop: 25,
            marginBottom: 10,
            fontWeight: "bold"
          }}
        >
          Similar Movies
        </Text>

        <FlatList
          data={similarMovies}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => {

            if (!item.poster_path) return null;

            return (
              <TouchableOpacity
                onPress={() =>
                  navigation.push("MovieDetails", {
                    movieId: item.id,
                    type:type
                  })
                }
                style={{ marginRight: 15 }}
              >
                <Image
                  source={{
                    uri: `https://image.tmdb.org/t/p/w500${item.poster_path}`
                  }}
                  style={{
                    width: 120,
                    height: 180,
                    borderRadius: 10
                  }}
                />
              </TouchableOpacity>
              );
          }}
        />
        <Text
  style={{
    color: "white",
    fontSize: 20,
    marginTop: 25,
    marginBottom: 10,
    fontWeight: "bold"
  }}
>
  Top Cast
</Text>

<FlatList
  data={cast}
  horizontal
  showsHorizontalScrollIndicator={false}
  keyExtractor={(item) => item.cast_id?.toString() || item.id.toString()}
  renderItem={({ item }) => {

    if (!item.profile_path) return null;

    return (
      <View style={{ marginRight: 15, alignItems: "center" }}>
        
        <Image
          source={{
            uri: `https://image.tmdb.org/t/p/w500${item.profile_path}`
          }}
          style={{
            width: 80,
            height: 80,
            borderRadius: 40
          }}
        />

        <Text
          numberOfLines={1}
          style={{
            color: "white",
            marginTop: 5,
            fontSize: 12,
            width: 80,
            textAlign: "center"
          }}
        >
          {item.name}
        </Text>

      </View>
    );
  }}
/>
      </View>

    </ScrollView>
    
  );
  
}