import GoogleSignIn from "@/components/GoogleSignIn";
import { icons } from "@/constants/icons";
import { useSignIn } from "@clerk/clerk-expo";
import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Link, useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Page() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const [isLoading, setIsLoading] = React.useState(false);
  const router = useRouter();

  const [emailAddress, setEmailAddress] = React.useState("");
  const [password, setPassword] = React.useState("");

  // Handle the submission of the sign-in form
  const onSignInPress = async () => {
    if (!isLoaded) return;
    if(!emailAddress || !password){
      Alert.alert("Error","Please fill in all fields");
      return
    }
    setIsLoading(true);
    // Start the sign-in process using the email and password provided
    try {
      const signInAttempt = await signIn.create({
        identifier: emailAddress,
        password,
      });

      // If sign-in process is complete, set the created session as active
      // and redirect the user
      if (signInAttempt.status === "complete") {
        await setActive({ session: signInAttempt.createdSessionId });
        router.replace("/");
      } else {
        // If the status isn't complete, check why. User might need to
        // complete further steps.
        console.error(JSON.stringify(signInAttempt, null, 2));
      }
    } catch (err) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2));
    } finally{
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-primary">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <View className="flex-1 px-6">
        {/* Header section */}
        <View className="flex-1 justify-center">
          <View className="items-center mb-8">
            <View className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl items-center justify-center mb-4 shadow-lg">
              <Image
                source={icons.logo}
                className='w-12 h-10 mt-20 mb-5 mx-auto'
              />
            </View>
            <Text className="text-3xl font-bold text-white mb-2">MovieApp</Text>
            <Text className="text-lg text-gray-300 text-center">
              Find your favorite movies
            </Text>
          </View>

          <View className="bg-primary rounded-2xl p-6 shadow-sm border-dark-100 mb-6">
            <Text className="text-2xl font-bold text-white mb-6 text-center">
              Welcome Back
            </Text>
            <View className="mb-4">
              <Text className="text-sm font-medium text-light-300 mb-2">
                Email
              </Text>
              <View className="flex-row items-center bg-primary rounded-xl px-4 py-4 border border-[#D9D9D9]">
                <Feather name="mail" size={20} color="#9CA3AF" />
                <TextInput
                  autoCapitalize="none"
                  value={emailAddress}
                  placeholder="Enter your email"
                  placeholderTextColor="#9CA3AF"
                  onChangeText={setEmailAddress}
                  className="flex-1 ml-3 text-white"
                  editable={!isLoading}
                />
              </View>
            </View>
            <View className="mb-6">
              <Text className="text-sm font-medium text-light-300 mb-2">
                Password
              </Text>
              <View className="flex-row items-center bg-primary rounded-xl px-4 py-4 border border-[#D9D9D9]">
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color="#9CA3AF"
                />
                <TextInput
                  value={password}
                  placeholder="Enter your password"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={true}
                  onChangeText={setPassword}
                  className="flex-1 ml-3 text-white"
                  editable={!isLoading}
                />
              </View>
            </View>
          </View>
          <TouchableOpacity
            className={`rounded-xl py-4 shadow-sm mb-4 ${
              isLoading ? "bg-gray-400" : "bg-blue-500"
            }`}
            onPress={onSignInPress}
            disabled={isLoading}
            activeOpacity={0.8}
          >
            <View className="flex-row items-center justify-center">
              {isLoading ? (
                <Ionicons name="refresh" size={20} color="white" />
              ) : (
                <Ionicons name="log-in-outline" size={20} color="white" />
              )}
              <Text className="text-white font-semibold text-lg ml-2">
                {isLoading ? "Signing In..." : "Sign In"}
              </Text>
            </View>
          </TouchableOpacity>
          <View className="flex-row items-center my-4">
            <View className="flex-1 h-px bg-gray-400" />
            <Text className="px-4 text-gray-500 text-sm">or</Text>
            <View className="flex-1 h-px bg-gray-400" />
          </View>
          <GoogleSignIn/>
          <View className="flex-row justify-center items-center mt-4">
              <Text className="text-gray-600">Don't have an account?</Text>
              <Link href="/sign-up" asChild>
                <TouchableOpacity>
                  <Text className="text-blue-600 font-semibold">Sign Up</Text>
                </TouchableOpacity>
              </Link>
        </View>
        </View>
        
        <View className="pb-6">
          <Text className="text-center text-gray-500 text-sm">
              Watch your favorite movies
          </Text>
        </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
