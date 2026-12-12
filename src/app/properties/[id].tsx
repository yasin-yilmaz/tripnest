import { useCallback, useMemo, useRef } from "react";

import { differenceInDays } from "date-fns";
import { router, useLocalSearchParams } from "expo-router";
import { SquircleButton } from "expo-squircle-view";
import { nanoid } from "nanoid/non-secure";
import { Pressable, ScrollView, View } from "react-native";
import { toast } from "sonner-native";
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
import { useQuery } from "@tanstack/react-query";

import Header from "@/components/home/Header";
import AmenitiesList from "@/components/properties/AmenitiesList";
import PropertyImage from "@/components/properties/PropertyImage";
import Container from "@/components/UI/Container";
import LoadingIndicator from "@/components/UI/LoadingIndicator";
import Text from "@/components/UI/Text";

import { apiClient } from "@/api/apiClient";

import { today } from "@/constants";
import useCartStore from "@/store/useCart";
import { calendarTheme } from "@/themes/calendarTheme";
import { COLORS } from "@/themes/colors";

const PropertyDetailScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { data: currentProterty, isLoading } = useQuery<TProperty>({
    queryKey: ["property" + id],
    queryFn: async () => {
      const { data } = await apiClient.get(`/properties/${id}`);
      return data.property;
    },
  });

  const { calendarActiveDateRanges, onCalendarDayPress } = useDateRange();

  const addItem = useCartStore((state) => state.addItem);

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

  const calculateDays = () => {
    if (!calendarActiveDateRanges[0]?.startId) return 0;
    if (!calendarActiveDateRanges[0]?.endId) return 1;

    const startDate = new Date(calendarActiveDateRanges[0].startId);
    const endDate = new Date(calendarActiveDateRanges[0].endId);

    return differenceInDays(endDate, startDate) + 1;
  };

  if (isLoading) return <LoadingIndicator />;

  if (!currentProterty)
    return (
      <Container>
        <Text>Property Not Found</Text>
      </Container>
    );

  const hasSelectedDates = Boolean(calendarActiveDateRanges[0]?.startId);

  const days = calculateDays();
  const totalPrice = days * currentProterty.price_per_night;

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
        <View className="mt-4 flex-row items-center justify-between gap-4">
          <Text variant="subtitle-primary">{currentProterty.name}</Text>
          <View className="flex-row items-center gap-2">
            <Ionicons name="pricetag" size={16} color={COLORS["primary"]} />
            <Text variant="caption-primary">
              {currentProterty.price_per_night} per night
            </Text>
          </View>
        </View>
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
      <View className="bottom-0 left-0 right-0 mx-4 mt-auto flex-row items-center justify-center gap-4">
        {hasSelectedDates ? (
          <Pressable
            className="items-center"
            onPress={() => {
              bottomSheetRef.current?.expand();
            }}
          >
            <View className="flex-row items-center gap-1">
              <Ionicons name="pricetag" color={COLORS["primary"]} size={16} />
              <Text variant="body-primary" className="text-center">
                {totalPrice}
              </Text>
            </View>
            <Text variant="caption" className="text-center underline">
              {days === 1 ? "1 night" : `${days} nights`}
            </Text>
          </Pressable>
        ) : (
          <Pressable
            className="flex-row items-center gap-2"
            onPress={() => {
              bottomSheetRef.current?.expand();
            }}
          >
            <Ionicons
              name="calendar-outline"
              size={24}
              color={COLORS["primary"]}
            />
            <Text variant="body-primary" className="text-center underline">
              Select Dates
            </Text>
          </Pressable>
        )}
        <SquircleButton
          className="flex-grow"
          backgroundColor={COLORS["primary"]}
          borderRadius={16}
          style={{ paddingVertical: 16 }}
          onPress={() => {
            toast.success("Booked successfully");
            router.push("/checkout");
          }}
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
        <BottomSheetView style={{ flex: 1, paddingHorizontal: 24 }}>
          <View className="my-4 flex-row items-center justify-between">
            <View className="flex-row items-center justify-center gap-4">
              <Ionicons name="wallet" size={24} color={COLORS["primary"]} />
              <Text variant="subtitle">
                Price: $
                {hasSelectedDates
                  ? totalPrice
                  : `${currentProterty.price_per_night} per night`}
              </Text>
            </View>
          </View>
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
            className="mt-4 w-full flex-row items-center justify-center gap-2"
            style={{ padding: 16 }}
            onPress={() => {
              bottomSheetRef.current?.close();

              if (!hasSelectedDates || !calendarActiveDateRanges[0].startId) {
                console.error("error");
                return;
              }

              const cartItem: TICartItem = {
                id: nanoid(),
                image: currentProterty.images[0],
                name: currentProterty.name,
                product: currentProterty.id,
                price_per_night: currentProterty.price_per_night,
                quantity: 1,
                startDate: calendarActiveDateRanges[0].startId,
                endDate:
                  calendarActiveDateRanges[0]?.endId ??
                  calendarActiveDateRanges[0].startId,
                days: calculateDays(),
              };

              addItem(cartItem);
              bottomSheetRef?.current?.close();
            }}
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
