import { FlatList } from "react-native";

import Card from "@/components/home/Card";
import Discovery from "@/components/home/Discovery";
import Container from "@/components/UI/Container";
import Text from "@/components/UI/Text";

import { PROPERTIES } from "@/data/dummyData";

const HomeTab = () => {
  return (
    <Container>
      <Text variant="title">Home Page</Text>
      <FlatList
        data={PROPERTIES}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<Discovery properties={PROPERTIES} />}
        renderItem={({ item: property }) => <Card property={property} />}
        showsVerticalScrollIndicator={false}
      />
    </Container>
  );
};

export default HomeTab;
