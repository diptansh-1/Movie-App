import { Client, Databases, ID, Query } from "react-native-appwrite";

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;
const SAVEDMOVIE_COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_SAVEDMOVIE_COLLECTION_ID!

const client = new Client()
  .setEndpoint("https://cloud.appwrite.io/v1")
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

const database = new Databases(client);

export const updateSearchCount = async (query: string, movie: Movie) => {
  try {
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.equal("searchTerm", query),
    ]);

    if (result.documents.length > 0) {
      const existingMovie = result.documents[0];

      await database.updateDocument(
        DATABASE_ID,
        COLLECTION_ID,
        existingMovie.$id,
        {
          count: existingMovie.count + 1,
        }
      );
    } else {
      await database.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
        searchTerm: query,
        movie_id: movie.id,
        count: 1,
        title: movie.title,
        poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      });
    }
    console.log(result);
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getTrendingMovies = async (): Promise<
  TrendingMovie[] | undefined
> => {
  try {
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.limit(5),
      Query.orderDesc('count'),
    ]);

    return result.documents as unknown as TrendingMovie[];
  } catch (error) {
    console.log(error);
    return undefined;
  }
};


export const getSavedMovies = async (userId:string): Promise<
  SavedMovie[] | undefined
> => {
  try {
    const result = await database.listDocuments(DATABASE_ID, SAVEDMOVIE_COLLECTION_ID, [
      Query.equal('userId', userId),
      Query.orderDesc('$createdAt'),
    ]);

    return result.documents as unknown as SavedMovie[];
  } catch (error) {
    console.log(error);
    return undefined;
  }
};


export const saveMovie = async (movie:SavedMovie) => {
  try {
    const result = await database.listDocuments(DATABASE_ID, SAVEDMOVIE_COLLECTION_ID, [
      Query.equal('userId', movie.userId),
      Query.equal('movie_id', movie.movie_id),
    ]);
    if(result.documents.length === 0) {
      await database.createDocument(DATABASE_ID, SAVEDMOVIE_COLLECTION_ID, ID.unique(), movie);
    }
    
  } catch (error) {
    console.error("Error saving movie:", error);
    throw error;
  }
}

export const isMovieSaved = async (userId: string, movieId: number): Promise<boolean> => {
    try {
        const response = await database.listDocuments(
            DATABASE_ID,
            SAVEDMOVIE_COLLECTION_ID,
            [
                Query.equal("userId", userId),
                Query.equal("movie_id", movieId),
                Query.limit(1) // We only need to find one document
            ]
        );
        return response.documents.length > 0;
    } catch (error) {
        console.error("Error checking saved status:", error);
        return false;
    }
};


export const deleteSavedMovie = async (documentId: string) => {
  try {
    await database.deleteDocument(DATABASE_ID, SAVEDMOVIE_COLLECTION_ID, documentId);
  } catch (error) {
    console.error("Error deleting movie:", error);
    throw error;
  }
};
