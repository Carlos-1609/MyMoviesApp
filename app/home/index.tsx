import MainSlideShow from "@/presentation/components/movies/MainSlideShow";
import MovieHorizontalList from "@/presentation/components/movies/MovieHorizontalList";
import { useMovies } from "@/presentation/hooks/useMovies";
import React from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const HomeScreen = () => {
  const safeArea = useSafeAreaInsets();
  const { nowPlayingQuery, popularQuery, topRatedQuery, upcomingQuery } =
    useMovies();
  if (nowPlayingQuery.isLoading) {
    return (
      <View className="items-center justify-center flex-1">
        <ActivityIndicator size={30} color={"blue"} />
      </View>
    );
  }

  return (
    <ScrollView>
      <View className="mt-2 " style={{ paddingTop: safeArea.top }}>
        <Text className="text-3xl font-bold px-4 mb-2">Movies App</Text>
        <MainSlideShow movies={nowPlayingQuery.data ?? []} />
        <MovieHorizontalList
          movies={popularQuery.data ?? []}
          title="Populares"
          className="mb-5"
        />
        <MovieHorizontalList
          className="mb-5"
          movies={topRatedQuery.data?.pages.flat() ?? []} // We use flat because the pages is an array of arrays -> [[movies,movies], [movies,movies],[movies,movies]] -> after flat is a one dimensional array
          title="Top Rated"
          loadNextPage={topRatedQuery.fetchNextPage}
        />
        <MovieHorizontalList
          movies={upcomingQuery.data ?? []}
          title="Upcoming"
          className="mb-5"
        />
      </View>
    </ScrollView>
  );
};

export default HomeScreen;
