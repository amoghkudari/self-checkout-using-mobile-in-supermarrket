import React from "react";
import {
  View,
  Text,
  TouchableWithoutFeedback,
  ImageBackground,
  Dimensions
} from "react-native";
import Carousel from "react-native-reanimated-carousel";
import LinearGradient from "react-native-linear-gradient";

const { width } = Dimensions.get("window");

export default function TrendingMovies({ data,navigation }) {
  return (
    <View style={{ marginBottom: 25 }}>
      
      <Text
        style={{
          color: "white",
          fontSize: 22,
          marginLeft: 15,
          marginBottom: 15,
          fontWeight: "bold"
        }}
      >
        Trending
      </Text>

      <Carousel
        loop
        width={width * 0.75}
        height={360}
        autoPlay
        data={data}
        scrollAnimationDuration={1000}
        mode="parallax"
        modeConfig={{
          parallaxScrollingScale: 0.9,
          parallaxScrollingOffset: 60,
        }}
        style={{ alignSelf: "center" }}
        renderItem={({ item }) =>  (
        <MovieCard item={item} navigation={navigation} />
  )}
      />
    </View>
  );
}

const MovieCard = ({ item,navigation}) => {

  const title = item.title || item.name;
  return (
    <TouchableWithoutFeedback
     onPress={() =>
        navigation.navigate("MovieDetails", {
          movieId: item.id,
          type: item.media_type
        })
      }
    >
      <ImageBackground
        source={{
           uri: `https://image.tmdb.org/t/p/w780${item.poster_path}`
        }}
  
        style={{
          width: "100%",
          height: 350,
          borderRadius: 25,
          overflow: "hidden",
          justifyContent: "flex-end"
        }}
      >

       <Text
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            color: "white",
            backgroundColor: "rgba(0,0,0,0.6)",
            paddingHorizontal: 8,
            paddingVertical: 3,
            borderRadius: 5,
            fontSize: 12
          }}
        >
          {item.media_type === "tv" ? "📺 TV" : "🎬 Movie"}
        </Text>
        
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.9)"]}
          style={{
            padding: 15
          }}
        >
          <Text
            style={{
              color: "white",
              fontSize: 18,
              fontWeight: "bold"
            }}
          >
            {title}
          </Text>
        </LinearGradient>
      </ImageBackground>
    </TouchableWithoutFeedback>
  );
};