import React from "react";

import { format } from "date-fns";
import { SquircleView } from "expo-squircle-view";
import { View } from "react-native";

import Text from "@/components/UI/Text";

type Props = {
  date: string;
};

const CalendarDate = ({ date }: Props) => {
  const month = format(date, "MMM").toUpperCase();
  const day = format(date, "d").toUpperCase();
  const weekday = format(date, "EEE").toUpperCase();

  return (
    <SquircleView
      backgroundColor={"#e8e8e8"}
      borderRadius={16}
      style={{ paddingVertical: 4, paddingHorizontal: 4 }}
      cornerSmoothing={100}
      preserveSmoothing
    >
      <View className="mx-1 flex-row items-center justify-center">
        <Text variant="body" className="text-center">
          {month}
        </Text>
      </View>
      <View className="items-center py-2 ">
        <Text className="text-center" variant="subtitle">
          {day}
        </Text>
      </View>
      <View className="items-center p-1">
        <Text variant="caption" className="text-center text-gray-500">
          {weekday}
        </Text>
      </View>
    </SquircleView>
  );
};

export default CalendarDate;
