import { FlatList, View } from "react-native";

import BookingItem from "@/components/booking/BookingItem";
import Header from "@/components/home/Header";
import Container from "@/components/UI/Container";

import { BOOKINGS } from "@/data/dummyData";

const BookingTab = () => {
  return (
    <Container>
      <Header title="Bookings" />
      <FlatList
        data={BOOKINGS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <BookingItem booking={item} />}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View className="h-4"></View>}
      />
    </Container>
  );
};

export default BookingTab;
