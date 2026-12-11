import { useState } from "react";

import { FlatList, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { useDebounce } from "@uidotdev/usehooks";

import Header from "@/components/home/Header";
import SearchCard from "@/components/search/SearchCard";
import Container from "@/components/UI/Container";
import LoadingIndicator from "@/components/UI/LoadingIndicator";

import { apiClient } from "@/api/apiClient";

const SearchTab = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchQuery = useDebounce(searchTerm, 300);

  const { data: properties = [], isLoading } = useQuery({
    queryKey: ["properties-search", { searchTerm: debouncedSearchQuery }],
    queryFn: async () => {
      if (debouncedSearchQuery) {
        const { data } = await apiClient.get(
          `/properties/search?city=${debouncedSearchQuery}`,
        );
        return data.properties as TProperty[];
      } else {
        return [];
      }
    },
    staleTime: 1000 * 60,
  });

  console.log(properties);

  return (
    <Container>
      <Header title="Search" />

      {/* SEACRH AREA */}
      <View className="mx-4 flex-row items-center justify-center rounded-xl bg-gray-200 px-4 py-2">
        <View className="flex-row items-center justify-center">
          <Ionicons name="search" size={20} color="gray" />
          <TextInput
            className="ml-2 flex-1"
            placeholder="Search by City..."
            value={searchTerm}
            onChangeText={setSearchTerm}
            returnKeyType="search"
          />
        </View>
      </View>

      <FlatList
        data={properties}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <SearchCard property={item} />}
        ListFooterComponent={isLoading ? <LoadingIndicator /> : <></>}
        showsVerticalScrollIndicator
      />
    </Container>
  );
};

export default SearchTab;
