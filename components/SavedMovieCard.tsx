import React from "react";
import { Alert, Image, Text, TouchableOpacity, View } from "react-native";
// import { SavedMovie } from "@/types";
import { deleteSavedMovie } from "@/services/appwrite";
import { Ionicons } from "@expo/vector-icons"; // Assuming you want to use Ionicons for the checkmark
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link } from "expo-router";

type SavedMovieCardProps = {
  movie: SavedMovie;
  onDelete: () => void;
};

const SavedMovieCard = ({ movie, onDelete }: SavedMovieCardProps) => {
  const handleDelete = async () => {
    Alert.alert(
      "Remove Movie",
      `Are you sure you want to remove "${movie.title}" from your saved list?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Remove",
          onPress: async () => {
            try {
              await deleteSavedMovie(movie.$id);
              onDelete(); // Refetch the list
              Alert.alert("Success", "Movie removed from your list.");
            } catch (error) {
              console.error("Error deleting movie:", error);
              Alert.alert("Error", "Failed to remove movie.");
            }
          },
        },
      ]
    );
  };

  return (
    <View className="flex-row items-start bg-secondary rounded-lg overflow-hidden mb-4 p-2 mx-auto w-full max-w-lg">
      {/* Movie Poster - Left Side */}
      <Link href={`/movies/${movie.movie_id}`} asChild>
        <TouchableOpacity className="w-1/3 aspect-[2/3] rounded-md overflow-hidden relative mr-3">
          <Image
            source={{ uri: movie.poster_url }}
            className="w-full h-full"
            resizeMode="cover"
          />
        </TouchableOpacity>
      </Link>

      {/* Movie Details - Right Side */}
      <View className="flex-1 justify-between py-1">
        <View>
          <View className="flex-row items-center mb-1">
            <View className="flex-1">
            <Text className="text-white font-bold text-lg" numberOfLines={2}>{movie.title}</Text>
            </View>
            {/* Checkmark icon for saved status / delete */}
            <TouchableOpacity onPress={handleDelete} className="p-1">
              <Ionicons name="close-circle" size={24} color="#A7A7A7" />
            </TouchableOpacity>
          </View>

          <View className="flex-row items-center flex-wrap mb-2">
            <Text className="text-gray-400 text-xs mr-2">{movie.release_date?.split("-")[0]}</Text>
            <View className="flex-row items-center mr-2">
              {/* IMDb Icon - Placeholder for a real icon */}
              <FontAwesome 
                name="imdb"// Replace with actual path to IMDb icon
                size={20}
                color='yellow'
                className="mr-1"
              />
              <Text className="text-gray-400 text-xs">{movie.vote_average.toFixed(1)}</Text>
            </View>
            {/* <Text className="text-green-500 text-xs mr-2">{(movie.vote_average * 10).toFixed(0)}%</Text>
            {movie.release_date !== null && ( // Conditionally render runtime if available
              <Text className="text-gray-400 text-xs">1h 65m</Text>
            )} */}
          </View>

          <Text className="text-gray-300 text-sm mb-3" numberOfLines={5}>{movie.overview}</Text>
        </View>

       
      </View>
    </View>
  );
};

export default SavedMovieCard;