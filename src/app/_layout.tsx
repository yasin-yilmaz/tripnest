import { SplashScreen, Stack } from "expo-router";

import "@/styles/global.css";

import { PropsWithChildren, useCallback, useEffect } from "react";

import { StatusBar } from "expo-status-bar";
import { Linking } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { Toaster } from "sonner-native";
import { useReactQueryDevTools } from "@dev-plugins/react-query";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { ThemeProvider } from "@react-navigation/native";
import { StripeProvider, useStripe } from "@stripe/stripe-react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { hydrateAuth } from "@/auth";
import theme from "@/themes/useTheme";

const queryClient = new QueryClient();

export const unstable_settings = {
  anchor: "(tabs)",
};

hydrateAuth();
SplashScreen.preventAutoHideAsync();

const Providers = ({ children }: PropsWithChildren) => {
  useReactQueryDevTools(queryClient);
  const { handleURLCallback } = useStripe();

  const deeplinkHandler = useCallback(
    async (url: string | null) => {
      if (!url) return;
      try {
        const stripeHandled = await handleURLCallback(url);

        if (stripeHandled) {
          console.log("handle stripe payment url");
        } else {
        }
      } catch (error) {
        console.log(error);
      }
    },
    [handleURLCallback],
  );

  useEffect(() => {
    const getInitialURL = async () => {
      try {
        const initialURL = await Linking.getInitialURL();
        await deeplinkHandler(initialURL!);
      } catch (error) {
        console.log(error);
      }
    };
    getInitialURL();
    const subscription = Linking.addEventListener("url", (event) => {
      deeplinkHandler(event.url);
    });
    return () => {
      subscription.remove();
    };
  }, [deeplinkHandler]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StripeProvider
        publishableKey={process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY!}
      >
        <QueryClientProvider client={queryClient}>
          <KeyboardProvider>
            <BottomSheetModalProvider>
              <ThemeProvider value={theme}>{children}</ThemeProvider>
            </BottomSheetModalProvider>
          </KeyboardProvider>
        </QueryClientProvider>
      </StripeProvider>
      <Toaster />
    </GestureHandlerRootView>
  );
};

export default function RootLayout() {
  return (
    <>
      <Providers>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="search" />
          <Stack.Screen name="properties/[id]" />
          <Stack.Screen name="signin" />
          <Stack.Screen name="signup" />
          <Stack.Screen name="welcome" />
          <Stack.Screen name="checkout" />
          <Stack.Screen name="payment-successful" />
          <Stack.Screen
            name="modal"
            options={{
              presentation: "modal",
            }}
          />
        </Stack>
      </Providers>
    </>
  );
}
