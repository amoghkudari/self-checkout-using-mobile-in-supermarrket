import React from "react";
import { View, Text, TouchableOpacity, FlatList, ImageBackground } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import RomanceMood from "../screens/rommo";
import SciFiMood from "../screens/scimo";
const genres = [
  {
    id: "1",
    name: "Action",
    poster: "https://image.tmdb.org/t/p/w780/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg"
  },
  {
    id: "2",
    name: "Comedy",
    poster: "https://image.tmdb.org/t/p/w780/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg"
  },
  {
    id: "3",
    name: "Drama",
    poster: "https://image.tmdb.org/t/p/w780/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
  },
  {
    id: "4",
    name: "Horror",
    poster: "https://image.tmdb.org/t/p/w780/1Xgjl22MkAZQUavvOeBqRehrvqO.jpg"
  },
  {
    id: "5",
    name: "Romance",
    poster: "https://image.tmdb.org/t/p/w780/jTswp6KyDYKtvC52GbHagrZbGvD.jpg"
  },
  {
   id: "6",
  name: "Sci-Fi",
  poster: "https://image.tmdb.org/t/p/w780/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"

  },
  {
    id: "7",
    name: "Thriller",
    poster: "https://image.tmdb.org/t/p/w780/3bhkrj58Vtu7enYsRolD1fZdja1.jpg"
  },
  {
    id: "8",
    name: "Adventure",
    poster: "https://image.tmdb.org/t/p/w780/mYLOqiStMxDK3fYZFirgrMt8z5d.jpg"
  }
];

/* Map Genre → Screen */
const genreScreens = {
  Action: "ActionMood",
  Comedy: "ComedyMood",
  Drama: "DramaMood",
  Horror: "HorrorMood",
  Romance: "RomanceMood",
  "Sci-Fi": "SciMood",
  Thriller:"ThrillerMood",
  Adventure: "AdventureMood"
};

export default function Genres({navigation}) {
  
  const renderGenre = ({ item }) => {

     const handlePress = () => {
      const screen = genreScreens[item.name];
      if (screen) {
        navigation.navigate(screen);
      }
    };

    return (
    <TouchableOpacity 
    style={{ width:"48%", marginBottom: 15 }}
       onPress={handlePress}
     >
        
      <ImageBackground
        source={{ uri: item.poster }}
        style={{
          height: 250,
          justifyContent: "flex-end",
          borderRadius: 20,
          overflow: "hidden"
        }}
      >
        <LinearGradient
  colors={["transparent", "rgba(0,0,0,0.9)"]}
  style={{
    padding: 10
  }}
>
          <Text
            style={{
              color: "white",
              fontSize: 16,
              fontWeight: "bold",
              textAlign: "center"
            }}
          >
            {item.name}
          </Text>
     </LinearGradient>

      </ImageBackground>

    </TouchableOpacity>
  );
};

  return (
    <View style={{ marginTop: -10 }}>

      <Text
        style={{
          color: "white",
          fontSize: 20,
          fontWeight: "bold",
          marginLeft: 15,
          marginBottom: 15,
    
        }}
      >
        Browse by Genre
      </Text>

      <FlatList
        data={genres}
        renderItem={renderGenre}
        numColumns={2}
        scrollEnabled={false}
        keyExtractor={(item) => item.id}
         columnWrapperStyle={{
    justifyContent: "space-between",
    paddingHorizontal: 25
  }}
        

      />

    </View>
  );
}