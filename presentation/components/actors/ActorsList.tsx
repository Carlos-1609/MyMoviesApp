import { Cast } from "@/infrastructure/interfaces/movie.interface";
import React from "react";
import { FlatList, Text, View } from "react-native";
import ActorCard from "./ActorCard";

interface Props {
  actors: Cast[];
}

const ActorsList = ({ actors }: Props) => {
  return (
    <View className="mt-5 mb-20">
      <Text className="text-2xl font-semibold px-5">Actores</Text>
      <FlatList
        showsHorizontalScrollIndicator={false}
        horizontal
        data={actors}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={({ item }) => <ActorCard actor={{ ...item }} />}
      ></FlatList>
    </View>
  );
};

export default ActorsList;
