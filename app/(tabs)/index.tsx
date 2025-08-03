import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  return (
    <ScrollView className="flex-1 bg-yellow-100 px-4 py-6">
      {/* Header Section */}
      <View className="mb-6 bg-black p-4 rounded">
        <Text className="text-2xl font-bold text-orange-800">
          Welcome to React Native
        </Text>
        <Text className="text-lg text-orange-700 mt-2">
          This page is styled entirely using Tailwind CSS via NativeWind.
        </Text>
      </View>

      {/* Features Section */}
      <View className="space-y-4">
        <Text className="text-2xl font-semibold text-rose-700">Features</Text>

        <View className="bg-red-300 rounded-xl p-4">
          <Text className="text-xl font-bold text-white">
            🚀 Fast Development
          </Text>
          <Text className="text-white mt-1">
            Build beautiful layouts quickly using Tailwind’s utility classes.
          </Text>
          <Text className="text-white text-center mt-2">
            Lorem ipsum dolor sit amet consectetur adipisicing elit...
          </Text>
        </View>

        <View className="bg-green-100 rounded-xl p-4">
          <Text className="text-xl font-bold text-green-800">
            🎨 Utility-First Styling
          </Text>
          <Text className="text-green-700 mt-1">
            Combine class names to create complex designs with minimal code.
          </Text>
        </View>

        <View className="bg-purple-100 rounded-xl p-4">
          <Text className="text-xl font-bold text-purple-800">
            💡 Instant Feedback
          </Text>
          <Text className="text-purple-700 mt-1">
            See your changes live as you update styles — no rebuild needed.
          </Text>
        </View>
      </View>

      {/* Call to Action */}
      <View className="mt-10 items-center bg-indigo-100 p-4 rounded">
        <Text className="text-xl font-semibold text-indigo-800 mb-2">
          Want to explore more?
        </Text>
        <Pressable
          onPress={() => {
            router.push("/dashboard/index");
          }}
          className="bg-indigo-600 px-6 py-3 rounded-full"
        >
          <Text className="text-white text-lg font-medium">Get Started</Text>
        </Pressable>
      </View>

      {/* Footer */}
      <View className="mt-16 items-center bg-cyan-100 py-2 rounded">
        <Text className="text-cyan-800 text-sm">
          Built with 💙 using Expo + NativeWind
        </Text>
      </View>
    </ScrollView>
  );
}
