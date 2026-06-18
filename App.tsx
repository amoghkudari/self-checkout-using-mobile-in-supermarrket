import React from "react";
import { SafeAreaView, StatusBar } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "./Components/Home";
import ActionMood from "./screens/actionmo";
import ComedyMood from "./screens/comedymo";
import DramaMood from "./screens/dramamo";
import HorrorMood from "./screens/horrormo";
import RomanceMood from "./screens/rommo";
import SciMood from "./screens/scimo";
import ThrillerMood from "./screens/trillmo";
import AdventureMood from "./screens/advenmo";
import MovieList from "./screens/movielist";
import MovieDetails from "./screens/moviedetail";
import SearchScreen from "./screens/search";




const Stack = createNativeStackNavigator();


export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />

   <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="ActionMood" component={ActionMood} />
        <Stack.Screen name="ComedyMood" component={ComedyMood} />
        <Stack.Screen name="DramaMood" component={DramaMood} />
        <Stack.Screen name="HorrorMood" component={HorrorMood} />
        <Stack.Screen name="RomanceMood" component={RomanceMood} />
        <Stack.Screen name="SciMood" component={SciMood} />
        <Stack.Screen name="ThrillerMood" component={ThrillerMood} />
        <Stack.Screen name="AdventureMood" component={AdventureMood} />
        <Stack.Screen name="MovieList" component={MovieList} />
        <Stack.Screen name="MovieDetails" component={MovieDetails} />
        <Stack.Screen name="Search" component={SearchScreen} />


        
      </Stack.Navigator>
    </NavigationContainer>

    </SafeAreaView>
  );
}