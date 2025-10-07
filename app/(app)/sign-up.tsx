import { icons } from "@/constants/icons";
import { useSignUp } from "@clerk/clerk-expo";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Link, useRouter } from "expo-router";
import * as React from "react";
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

export default function SignUpScreen() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const [isLoading, setIsLoading] = React.useState(false);
  const router = useRouter();

  const [emailAddress, setEmailAddress] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [pendingVerification, setPendingVerification] = React.useState(false);
  const [code, setCode] = React.useState("");

  // Handle submission of sign-up form
  const onSignUpPress = async () => {
    if (!isLoaded) return;
        if(!emailAddress || !password){
          Alert.alert("Error","Please fill in all fields");
          return
        }
        setIsLoading(true);

    // Start sign-up process using email and password provided
    try {
      await signUp.create({
        emailAddress,
        password,
      });

      // Send user an email with verification code
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });

      // Set 'pendingVerification' to true to display second form
      // and capture OTP code
      setPendingVerification(true);
    } catch (err) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2));
    } finally{
      setIsLoading(false);
    }
  };

  // Handle submission of verification form
  const onVerifyPress = async () => {
    if (!isLoaded) return;
        if(!code){
          Alert.alert("Error","Please enter the verification code");
          return;
        }
        setIsLoading(true);

    try {
      // Use the code the user provided to attempt verification
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code,
      });

      // If verification was completed, set the session to active
      // and redirect the user
      if (signUpAttempt.status === "complete") {
        await setActive({ session: signUpAttempt.createdSessionId });
        router.replace("/");
      } else {
        // If the status is not complete, check why. User may need to
        // complete further steps.
        console.error(JSON.stringify(signUpAttempt, null, 2));
      }
    } catch (err) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2));
    } finally{
      setIsLoading(false);
    }
  };

  if (pendingVerification) {
    return (
      <SafeAreaView className="flex-1 bg-primary">
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1"
        >
          <View className="flex-1 px-6">
            <View className="flex-1 justify-center">
              <View className="items-center mb-8">
                <View className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl items-center justify-center mb-4 shadow-lg">
                  <Ionicons name="mail" size={40} color="white" />
                </View>
                <Text className="text-3xl font-bold text-white mb-2">
                  Check Your Email
                </Text>
                <Text className="text-lg text-gray-300 text-center">
                  We've sent a verification code to{"\n"}
                  {emailAddress}
                </Text>
              </View>
              {/* verification form */}
              <View className="bg-primary rounded-2xl p-6 shadow-sm border mb-6">
                <Text className="text-2xl font-bold text-white mb-6 text-center">
                  Enter Verification Code
                </Text>

                {/* Code input */}
                <View className="mb-6">
                  <Text className="text-sm font-medium text-light-300 mb-2">
                    Verification Code
                  </Text>
                  <View className="flex-row items-center bg-primary rounded-xl px-4 py-4 border border-[#D9D9D9]">
                    <Ionicons name="key-outline" size={20} color="#9CA3AF" />
                    <TextInput
                      value={code}
                      placeholder="Enter 6-digit code"
                      placeholderTextColor="#9CA3AF"
                      onChangeText={setCode}
                      className="flex-1 ml-3 text-white text-center text-lg tracking-widest"
                      keyboardType="number-pad"
                      maxLength={6}
                      editable={!isLoading}
                    />
                  </View>
                </View>
                <TouchableOpacity
            className={`rounded-xl py-4 shadow-sm mb-4 ${
              isLoading ? "bg-gray-400" : "bg-green-600"
            }`}
            onPress={onVerifyPress}
            disabled={isLoading}
            activeOpacity={0.8}
          >
            <View className="flex-row items-center justify-center">
              {isLoading ? (
                <Ionicons name="refresh" size={20} color="white" />
              ) : (
                <Ionicons name="checkmark-circle-outline" size={20} color="white" />
              )}
              <Text className="text-white font-semibold text-lg ml-2">
                {isLoading ? "Verifying..." : "Verify Email"}
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity className="py-2">
            <Text className="text-blue-600 font-medium text-center">
              Didn't receive the code? Resend
            </Text>
          </TouchableOpacity>
              </View>
            </View>
            {/* footer */}
            <View className="pb-6">
              <Text className="text-center text-gray-500 text-sm">
                Almost there: Just one more step
              </Text>
            </View>
          </View>

          
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-primary">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View className="flex-1 px-6">
          {/*Main*/}
          <View className="flex-1 justify-center">
            <View className="items-center mb-8">
              <View className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl items-center justify-center mb-4 shadow-lg">
                <Image
                  source={icons.logo}
                  className='className="w-12 h-10 mt-20 mb-5 mx-auto"'
                />
              </View>
              <Text className="text-3xl font-bold text-white mb-2">
                Join MovieApp
              </Text>
              <Text className="text-lg text-gray-300 text-center">
                Find your favorite movies
              </Text>
            </View>

            {/* signupform */}
            <View className="bg-primary rounded-2xl p-6 shadow-sm border-dark-100 mb-6">
              <Text className="text-2xl font-bold text-white mb-6 text-center">
                Create Your Account
              </Text>
              <View className="mb-4">
                <Text className="text-sm font-medium text-light-300 mb-2">
                  Email
                </Text>
                <View className="flex-row items-center bg-primary rounded-xl px-4 py-4 border border-[#D9D9D9]">
                  <Ionicons name="mail-outline" size={20} color="#9CA3AF" />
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
                <Text className="text-xs text-gray-500 mt-1">
                  Must be at least 8 characters
                </Text>
              </View>
              <TouchableOpacity
                className={`rounded-xl py-4 shadow-sm mb-4 ${
                  isLoading ? "bg-gray-400" : "bg-blue-500"
                }`}
                onPress={onSignUpPress}
                disabled={isLoading}
                activeOpacity={0.8}
              >
                <View className="flex-row items-center justify-center">
                  {isLoading ? (
                    <Ionicons name="refresh" size={20} color="white" />
                  ) : (
                    <Ionicons
                      name="person-add-outline"
                      size={20}
                      color="white"
                    />
                  )}
                  <Text className="text-white font-semibold text-lg ml-2">
                    {isLoading ? "Creating Account..." : "Create Account"}
                  </Text>
                </View>
              </TouchableOpacity>
              <Text className="text-xs text-gray-500 text-center mb-4">
                By signing up, you agree to our Terms of Service and Privacy
                Policy
              </Text>
            </View>
            <View className="flex-row justify-center items-center">
              <Text className="text-gray-600">Already have an account?</Text>
              <Link href="/sign-in" asChild>
                <TouchableOpacity>
                  <Text className="text-blue-600 font-semibold">Sign In</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
          {/* footer */}
          <View className="pb-6">
            <Text className="text-center text-gray-500 text-sm">
              Ready to explore movies
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
