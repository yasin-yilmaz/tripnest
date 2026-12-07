import { useState } from "react";

import { FlatList, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Header from "@/components/home/Header";
import SearchCard from "@/components/search/SearchCard";
import Container from "@/components/UI/Container";
import Text from "@/components/UI/Text";

import { PROPERTIES } from "@/data/dummyData";

const SearchPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <Container>
      <Header title="Search" />
      <Text variant="body">{searchTerm}</Text>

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
        data={PROPERTIES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <SearchCard property={item} />}
      />
    </Container>
  );
};

export default SearchPage;
