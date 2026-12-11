import { SquircleView } from "expo-squircle-view";
import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Header from "@/components/home/Header";
import Container from "@/components/UI/Container";
import ImageWithSquircle from "@/components/UI/ImageWithSquircle";
import Text from "@/components/UI/Text";

import useAuth from "@/auth";
import { COLORS } from "@/themes/colors";

const user: TUser = {
  id: "",
  avatar:
    "https://c7.alamy.com/comp/2PWERD5/student-avatar-illustration-simple-cartoon-user-portrait-user-profile-icon-youth-avatar-vector-illustration-2PWERD5.jpg",
  bookings: [],
  created_at: "",
  email: "user@example.com",
  name: "",
  username: "user01",
  properties: [],
};

const ProfileTab = () => {
  const signOut = useAuth((state) => state.signOut);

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
          image={user.avatar}
          width={256}
          height={256}
          borderRadius={48}
        />
      </View>
      <View className="mt-4 items-center">
        <Text variant="title" className="text-center">
          {user.email}
        </Text>
        <Text variant="subtitle" className="text-center">
          @{user.username}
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
              4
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
              1
            </Text>
          </View>
        </View>
        <View>
          <View className="flex-row items-center justify-center rounded-xl bg-gray-200 p-8">
            <Ionicons name="albums" size={24} color={COLORS["primary"]} />
          </View>
          <View className="mt-4 flex-row items-center justify-center gap-4">
            <Text variant="body" className="text-center">
              Favorite
            </Text>
            <Text variant="body" className="text-center">
              1
            </Text>
          </View>
        </View>
      </SquircleView>
    </Container>
  );
};

export default ProfileTab;
