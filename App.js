import { AppState, View, Image, StatusBar } from "react-native"; 
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";
import {GameProvider} from './src/context/GameContext';
import { FontProvider } from "./src/context/FontContext";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import ShopScreen from "./src/screens/ShopScreen";
import LevelScreen from "./src/screens/LevelScreen";
import GameScreen from "./src/screens/GameScreen";

const Stack = createStackNavigator();

export default function App() {

  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  return (
    <GameProvider>
      <FontProvider>
        <NavigationContainer>
          <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
          <Stack.Navigator initialRouteName="Preview">
            <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Shop" component={ShopScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Level" component={LevelScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Game" component={GameScreen} options={{ headerShown: false }} />
          </Stack.Navigator>
        </NavigationContainer>
      </FontProvider>
      </GameProvider>
  );
}
