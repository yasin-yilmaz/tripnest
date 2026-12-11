import { SquircleView } from "expo-squircle-view";
import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";

import Header from "@/components/home/Header";
import Container from "@/components/UI/Container";
import ImageWithSquircle from "@/components/UI/ImageWithSquircle";
import LoadingIndicator from "@/components/UI/LoadingIndicator";
import Text from "@/components/UI/Text";

import { apiClient } from "@/api/apiClient";

import useAuth from "@/auth";
import { COLORS } from "@/themes/colors";

type TUser = {
  id: string;
  name: string;
  email: string;
  image: string;
  favoritePropertiesCount: number;
  bookingsCount: number;
};

const ProfileTab = () => {
  const signOut = useAuth((state) => state.signOut);

  const { data: user, isLoading } = useQuery({
    queryKey: ["stats"],
    queryFn: async () => {
      const response = await apiClient.get("/users/stats");
      return response.data.stats as TUser;
    },
  });

  if (isLoading) return <LoadingIndicator />;

  return (
    <Container>
      <Header
        title="Profile"
        headerAction={{
          name: "log-out",
          onPress: () => signOut(),
        }}
      />
      <View className="flex-row items-center justify-center">
        <ImageWithSquircle
          image={user?.image || ""}
          width={256}
          height={256}
          borderRadius={48}
        />
      </View>
      <View className="mt-4 items-center">
        <Text variant="title" className="text-center">
          {user?.email || ""}
        </Text>
        <Text variant="subtitle" className="text-center">
          @{user?.name}
        </Text>
      </View>
      <SquircleView className="m-4 mt-10 flex flex-row flex-wrap justify-around">
        <View>
          <View className="flex-row items-center justify-center rounded-xl bg-gray-200 p-8">
            <Ionicons name="stats-chart" size={24} color={COLORS["primary"]} />
          </View>
          <View className="mt-4 flex-row items-center justify-center gap-4">
            <Text variant="body" className="text-center">
              Trips
            </Text>
            <Text variant="body" className="text-center">
              {user?.bookingsCount || 0}
            </Text>
          </View>
        </View>
        <View>
          <View className="flex-row items-center justify-center rounded-xl bg-gray-200 p-8">
            <Ionicons name="heart" size={24} color={COLORS["primary"]} />
          </View>
          <View className="mt-4 flex-row items-center justify-center gap-4">
            <Text variant="body" className="text-center">
              Favorite
            </Text>
            <Text variant="body" className="text-center">
              {user?.favoritePropertiesCount}
            </Text>
          </View>
        </View>
        <View>
          <View className="flex-row items-center justify-center rounded-xl bg-gray-200 p-8">
            <Ionicons name="albums" size={24} color={COLORS["primary"]} />
          </View>
          <View className="mt-4 flex-row items-center justify-center gap-4">
            <Text variant="body" className="text-center">
              Albums
            </Text>
            <Text variant="body" className="text-center">
              {user?.favoritePropertiesCount}
            </Text>
          </View>
        </View>
      </SquircleView>
    </Container>
  );
};

export default ProfileTab;
