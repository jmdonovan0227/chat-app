import { Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";

export default function Index() {
  return (
    <View className="flex-1 justify-center items-center bg-white">
      <Text className="text-3xl text-blue-500 font-bold">Hello World!</Text>
      <StatusBar style="auto" />
    </View>
  );
}
