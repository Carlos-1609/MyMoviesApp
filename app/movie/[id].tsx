import ActorsList from "@/presentation/components/actors/ActorsList";
import MovieDescription from "@/presentation/components/movie/MovieDescription";
import MovieHeader from "@/presentation/components/movie/MovieHeader";
import { useMovie } from "@/presentation/hooks/useMovie";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";

const MovieScreen = () => {
  const { id } = useLocalSearchParams();
  const { movieQuery, movieActorsQuery } = useMovie(+id);

  if (movieQuery.isLoading || !movieQuery.data) {
    return (
      <View className="justify-center items-center flex-1">
        <Text className="mb-4">Espere Por Favor</Text>
        <ActivityIndicator color={"purple"} size={30}></ActivityIndicator>
      </View>
    );
  }

  if (movieActorsQuery.isLoading || !movieActorsQuery.data) {
    return (
      <View className="justify-center items-center flex-1">
        <Text className="mb-4">Cargando Actores</Text>
        <ActivityIndicator color={"purple"} size={30}></ActivityIndicator>
      </View>
    );
  }
  return (
    <ScrollView>
      <MovieHeader
        originalTitle={movieQuery.data?.orginalTitle ?? ""}
        title={movieQuery.data?.title ?? ""}
        poster={movieQuery.data?.poster ?? ""}
      />
      <MovieDescription movie={movieQuery.data} />
      <ActorsList actors={movieActorsQuery.data} />
    </ScrollView>
  );
};

export default MovieScreen;
