import React,{useEffect,useState} from "react";
import { View, ScrollView, Text, TouchableOpacity } from "react-native";
import TrendingMovies from "./trending";
import Genres from "./genre";

const API_KEY = "3a718a2c52d70b1de883b0094011cf48";

export default function Home({ navigation }) {

   const [trending, setTrending] = useState([]);

   useEffect(() => {
    fetchTrending();
  }, []);

  const fetchTrending = async () => {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/trending/all/day?api_key=${API_KEY}`
      );

      const data = await res.json();

        const filtered = data.results.filter(
        (item) => item.poster_path
      );

      setTrending(filtered);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "black" }}>
      
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            marginTop: 20,
            marginHorizontal: 20
          }}
        >
          <Text style={{ color: "white",
            fontSize: 26,
            textAlign:"center"
            }}>
            Movies
          </Text>

          {/* SEARCH ICON */}
          <TouchableOpacity
            onPress={() => navigation.navigate("Search")}
             style={{
      position: "absolute",
      right: 0
    }}
  >
          
            <Text style={{ fontSize: 22 }}>🔍</Text>
          </TouchableOpacity>
        </View>

        {/* Trending */}
        <TrendingMovies data={trending} navigation={navigation} />

        {/* Genres */}
        <Genres navigation={navigation} />

      </ScrollView>

    </View>
  );
}