import { FlatList, View } from "react-native";

import Card from "@/components/home/Card";
import Container from "@/components/UI/Container";
import Image from "@/components/UI/Image";
import Text from "@/components/UI/Text";

import { PROPERTIES } from "@/data/dummyData";

const HomeTab = () => {
  return (
    <Container>
      <Text variant="title">Home Page</Text>
      <FlatList
        data={PROPERTIES}
        keyExtractor={(item) => item.id}
        renderItem={({ item: property }) => <Card property={property} />}
        showsVerticalScrollIndicator={false}
      />
    </Container>
  );
};

export default HomeTab;
