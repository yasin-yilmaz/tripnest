import { useCallback, useEffect, useMemo, useRef } from "react";

import { useLocalSearchParams } from "expo-router";
import { SquircleButton } from "expo-squircle-view";
import { ScrollView, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import {
  Calendar,
  toDateId,
  useDateRange,
} from "@marceloterreiro/flash-calendar";

import Header from "@/components/home/Header";
import AmenitiesList from "@/components/properties/AmenitiesList";
import PropertyImage from "@/components/properties/PropertyImage";
import Container from "@/components/UI/Container";
import Text from "@/components/UI/Text";

import { PROPERTIES } from "@/data/dummyData";

import { today } from "@/constants";
import { calendarTheme } from "@/themes/calendarTheme";
import { COLORS } from "@/themes/colors";

const PropertyDetailScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { calendarActiveDateRanges, onCalendarDayPress } = useDateRange();

  const currentProterty = PROPERTIES.find((pro) => pro.id === id);

  const bottomSheetRef = useRef<BottomSheet>(null);

  const snapPoints = useMemo(() => ["60%"], []);

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        pressBehavior="close"
        opacity={0.5}
      />
    ),
    [],
  );

  useEffect(() => {
    console.log(calendarActiveDateRanges);
  }, [calendarActiveDateRanges]);

  if (!currentProterty)
    return (
      <Container>
        <Text>Property Not Found</Text>
      </Container>
    );

  return (
    <Container>
      <Header title="Property" />

      {/* CONTENT */}
      <ScrollView className="bg-gray-200 p-4">
        <PropertyImage
          imageURL={currentProterty?.images[1]}
          rating={4}
          isFavorite={currentProterty.is_favorite}
        />
        <Text variant="subtitle-primary" className="mt-4">
          {currentProterty.name}
        </Text>
        <View className="flex-row items-center">
          <Ionicons name="location" size={16} color={COLORS["primary"]} />
          <Text variant="body-primary" className="text-center">
            {currentProterty.city}, {currentProterty.country}
          </Text>
        </View>
        <Text variant="body" className="mt-4 text-gray-700">
          {currentProterty.description}
        </Text>
        <View className="mt-4">
          <AmenitiesList amenities={currentProterty.amenities} />
        </View>
      </ScrollView>

      {/*BOTTOM BOOK NOW BUTTON */}
      <View className="bottom-0 left-0 right-0 mx-4 mt-auto flex-row items-center justify-center">
        <SquircleButton
          className="flex-grow"
          backgroundColor={COLORS["primary"]}
          borderRadius={16}
          style={{ paddingVertical: 16 }}
          onPress={() => bottomSheetRef.current?.snapToIndex(1)}
        >
          <Text variant="button">Book Now!</Text>
        </SquircleButton>
      </View>
      {/* BOTTOM SHEET */}
      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        style={{ zIndex: 100 }}
      >
        <BottomSheetView style={{ flex: 1, padding: 36, alignItems: "center" }}>
          <Text variant="body" className="text-center">
            Pirce
          </Text>
          <Calendar
            calendarMonthId={toDateId(new Date())}
            onCalendarDayPress={onCalendarDayPress}
            calendarMinDateId={today}
            calendarActiveDateRanges={calendarActiveDateRanges}
            theme={calendarTheme}
          />
          <SquircleButton
            backgroundColor={COLORS["primary"]}
            borderRadius={24}
            cornerSmoothing={100}
            preserveSmoothing
            className="mx-8 w-full flex-row items-center justify-center gap-2"
            style={{ padding: 16 }}
            onPress={() => bottomSheetRef.current?.close()}
          >
            <Ionicons name="checkmark-circle" size={20} color={"white"} />
            <Text variant="button">Confirm</Text>
          </SquircleButton>
        </BottomSheetView>
      </BottomSheet>
    </Container>
  );
};

export default PropertyDetailScreen;
