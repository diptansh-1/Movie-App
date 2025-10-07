import { icons } from "@/constants/icons";
import { isMovieSaved, saveMovie } from "@/services/appwrite";
import { useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons"; // Import Ionicons
import { Link } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, Image, Text, TouchableOpacity, View } from "react-native";

const MovieCard = ({
  id,
  poster_path,
  title,
  vote_average,
  release_date,
  overview,
  vote_count
}: Movie) => {

  const {user} = useUser();
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const checkStatus = async () => {
      if (user?.id) {
        const savedStatus = await isMovieSaved(user.id, id);
        setIsSaved(savedStatus);
      }
    };
    checkStatus();
  }, [user, id]);

  const handleSave = async (e: any) => {
    e.stopPropagation();
    e.preventDefault();

    const userId = user?.id;

    if (!userId) {
      Alert.alert("Error", "Please log in to save movies.");
      return;
    }

    if (isSaved) {
        Alert.alert("Already Saved", `"${title}" is already in your list!`);
        return;
    }
    
    const savedMovie: SavedMovie = {
      userId: userId,
      movie_id: id,
      title,
      poster_url: `https://image.tmdb.org/t/p/w500${poster_path}`,
      release_date,
      vote_average: Math.round(vote_average),
      vote_count,
      overview
    };

    try {
      await saveMovie(savedMovie);
      setIsSaved(true);
      Alert.alert("Success", `"${title}" saved to your list!`);
    } catch (error) {
      console.error("Error saving movie:", error);
      Alert.alert("Error", "Failed to save movie. It might already be saved or there was a network issue.");
    }
  };

  return (
    <View className="w-[30%] relative">
      <Link href={`/movies/${id}`} asChild>
        <TouchableOpacity>
          <Image
            source={{
              uri: poster_path
                ? `https://image.tmdb.org/t/p/w500${poster_path}`
                : "https://placehold.co/600x400/1a1a1a/ffffff.png",
            }}
            className="w-full h-52 rounded-lg"
            resizeMode="cover"
          />
          <Text className="text-sm font-bold text-white mt-2" numberOfLines={1}>{title}</Text>
          <View className="flex-row items-center justify-start gap-x-1">
            <Image source={icons.star} className="size-4" />
            <Text className="text-xs text-white font-bold uppercase">
              {Math.round(vote_average / 2)}
            </Text>
          </View>
          <View className="flex-row items-center justify-between">
            <Text className="text-xs text-light-300 font-medium mt-1">
              {release_date?.split("-")[0]}
            </Text>
          </View>
        </TouchableOpacity>
      </Link>

      {/* Save icon positioned absolutely */}
      <TouchableOpacity 
        onPress={handleSave}
        className="absolute top-2 right-2 p-1 bg-gray-800/70 rounded-full"
      >
        <Ionicons
          name={isSaved ? "bookmark" : "bookmark-outline"} // Use filled/outline icons
          size={24}
          color={isSaved ? "#FFD700" : "white"} // Change color based on saved status
        />
      </TouchableOpacity>
    </View>
  );
};

export default MovieCard;