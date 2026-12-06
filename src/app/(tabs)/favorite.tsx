import { ResponsiveGrid } from "react-native-flexible-grid";

import FavoriteCard from "@/components/favorites/FavoriteCard";
import Header from "@/components/home/Header";
import Container from "@/components/UI/Container";

import { FAVORITES } from "@/data/dummyData";

const FavoriteTab = () => {
  return (
    <Container>
      <Header title="Favorites" />
      <ResponsiveGrid
        data={FAVORITES}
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
