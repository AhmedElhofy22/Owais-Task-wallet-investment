import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [loaded, error] = useFonts({
    Bold: require("../assets/fonts/LamaSans-Bold.ttf"),
    ExtraBold: require("../assets/fonts/LamaSans-ExtraBold.ttf"),
    ExtraLight: require("../assets/fonts/LamaSans-ExtraLight.ttf"),
    Light: require("../assets/fonts/LamaSans-Light.ttf"),
    Medium: require("../assets/fonts/LamaSans-Medium.ttf"),
    Regular: require("../assets/fonts/LamaSans-Regular.ttf"),
    SemiBold: require("../assets/fonts/LamaSans-SemiBold.ttf"),
    Thin: require("../assets/fonts/LamaSans-Thin.ttf"),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }
  return <Text style={{ fontFamily: "ExtraBold" }}>Hello World</Text>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
