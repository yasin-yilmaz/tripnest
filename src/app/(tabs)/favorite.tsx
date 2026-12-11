import { useFocusEffect } from "expo-router";
import { ResponsiveGrid } from "react-native-flexible-grid";
import { useQuery } from "@tanstack/react-query";

import FavoriteCard from "@/components/favorites/FavoriteCard";
import Header from "@/components/home/Header";
import Container from "@/components/UI/Container";
import LoadingIndicator from "@/components/UI/LoadingIndicator";

import { apiClient } from "@/api/apiClient";

const FavoriteTab = () => {
  const {
    data = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["favorites"],
    queryFn: async () => {
      const response = await apiClient.get("/favorites");
      return response.data.favorites;
    },
  });

  useFocusEffect(() => {
    refetch();
  });

  if (isLoading) return <LoadingIndicator />;

  return (
    <Container>
      <Header title="Favorites" />
      <ResponsiveGrid
        data={data}
        keyExtractor={(item: TFavorite) => item.id}
        renderItem={({ item }: { item: TFavorite }) => (
          <FavoriteCard favorite={item} />
        )}
        maxItemsPerColumn={2}
        itemUnitHeight={256}
      />
    </Container>
  );
};

export default FavoriteTab;
