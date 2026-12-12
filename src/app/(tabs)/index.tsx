import { useEffect } from "react";

import { router } from "expo-router";
import { FlatList } from "react-native";
import { useQuery } from "@tanstack/react-query";

import Card from "@/components/home/Card";
import Discovery from "@/components/home/Discovery";
import MainHeader from "@/components/home/MainHeader";
import Container from "@/components/UI/Container";
import LoadingIndicator from "@/components/UI/LoadingIndicator";

import { PROPERTIES } from "@/data/dummyData";

import { apiClient } from "@/api/apiClient";

const HomeTab = () => {
  const { data = [], isLoading } = useQuery({
    queryKey: ["properties"],
    queryFn: async () => {
      const response = await apiClient.get("/properties");
      return response.data.properties;
    },
  });

  // for develop
  useEffect(() => {
    setTimeout(() => {
      router.push("/payment-successful");
    }, 3000);
  }, []);

  if (isLoading) return <LoadingIndicator />;

  return (
    <Container>
      <MainHeader />
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<Discovery properties={PROPERTIES} />}
        renderItem={({ item: property }) => <Card property={property} />}
        showsVerticalScrollIndicator={false}
      />
    </Container>
  );
};

export default HomeTab;
