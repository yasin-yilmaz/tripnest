import { useEffect } from "react";

import { router } from "expo-router";
import { FlatList } from "react-native";

import Card from "@/components/home/Card";
import Discovery from "@/components/home/Discovery";
import MainHeader from "@/components/home/MainHeader";
import Container from "@/components/UI/Container";

import { PROPERTIES } from "@/data/dummyData";

const HomeTab = () => {
  useEffect(() => {
    setTimeout(() => {
      router.navigate("/welcome");
    }, 500);
  }, []);

  return (
    <Container>
      <MainHeader />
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
