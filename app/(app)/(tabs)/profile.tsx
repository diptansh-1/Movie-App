import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import { useAuth, useUser } from '@clerk/clerk-expo';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Alert, Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function Profile (){
  const {user} = useUser();
  const {signOut} = useAuth();
  const handleSignOut = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?",[
    {
      text: "Cancel",
      style: "cancel",
    },
    {
      text: "Sign Out",
      style: "destructive",
      onPress: () => signOut(),
    }
  ]);
  };

  const joinDate = user?.createdAt ? new Date(user.createdAt) : new Date();

  const formatJoinDate = (date:Date) => {
    return date.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric"
    })
  }
  return (
    <SafeAreaView className='bg-primary flex-1'>
      <Image source={images.bg} className="absolute w-full z-0" />
      <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />
      <View className='flex-1'>
      <View className='px-6 pt-8 pb-6'>
        <Text className='text-3xl font-bold text-white'>
          Profile
        </Text>
        <Text className='text-lg text-light-300'>Manage your account</Text>
      </View>
      <View className='px-6 mb-6'>
        <View className='bg-gray-800 rounded-2xl p-6 shadow-sm border-gray-100'>
          <View className='flex-row items-center mb-4'>
            <View className='w-16 h-16 bg-blue-600 rounded-full items-center justify-center mr-4'>
              <Image source={{
                uri: user?.externalAccounts[0]?.imageUrl ?? user?.imageUrl
              }}
              className='rounded-full'
              style= {{width:64,height:64}}
              />
            </View>
            <View className='flex-1'>
              <Text className='text-xl font-semibold text-white'>
                {user?.firstName && user?.lastName?`${user.firstName} ${user.lastName}`:user?.firstName || "User"}
              </Text>
              <Text className='text-light-200'>
                {user?.emailAddresses?.[0]?.emailAddress}
              </Text>
              <Text className='text-sm text-light-300 mt-1'>
                Member since {formatJoinDate(joinDate)}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View className='px-6 mb-8'>
        <TouchableOpacity
        onPress={handleSignOut}
        className='bg-red-600 rounded-2xl p-4 shadow-sm'
        activeOpacity={0.8}
        >
          <View className='flex-row items-center justify-center'>
            <Ionicons name='log-out-outline' size={20} color="white"/>
            <Text className='text-white font-semibold text-lg ml-2'>
              Sign Out
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      </View>


    </SafeAreaView>
  )
}