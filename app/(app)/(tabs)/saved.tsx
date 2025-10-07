import SavedMovieCard from '@/components/SavedMovieCard';
import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import { getSavedMovies } from '@/services/appwrite';
import useFetch from '@/services/useFetch';
import { useUser } from '@clerk/clerk-expo';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Image, RefreshControl, ScrollView, Text, View } from 'react-native';

export default function Saved() {
  const { user } = useUser();
  const [refreshing, setRefreshing] = useState(false);
  const userId = user?.id;

  const {
    data: savedMovies,
    loading,
    error,
    refetch,
  } = useFetch(() => getSavedMovies(userId!));

    const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  if (!userId) {
    return (
      <View className="flex-1 items-center justify-center bg-primary">
        <Text className="text-white text-lg">Please log in to see your saved movies.</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" resizeMode="cover" />
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#ffffff"
          />
        }
      >
        <View className="w-full flex-row justify-center items-center mt-20 mb-10">
          <Image source={icons.logo} className="w-12 h-10" />
          <Text className="text-2xl text-white font-bold ml-3">Saved Movies</Text>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#0000ff" className="mt-10 self-center" />
        ) : error ? (
          <Text className="text-red-500 px-5 my-3">Error: {error.message}</Text>
        ) : (
          <FlatList
            data={savedMovies}
            renderItem={({ item }) => (
              <SavedMovieCard
                movie={item}
                onDelete={() => refetch()}
              />
            )}
            keyExtractor={(item) => item.$id}
            contentContainerStyle={{}}
            ListEmptyComponent={
              <View className="mt-10 px-5">
                <Text className="text-center text-gray-500">No movies saved yet.</Text>
              </View>
            }
          />
        )}
      </ScrollView>
    </View>
  );
}