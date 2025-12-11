import { Slot, router, useRootNavigationState } from "expo-router";
import { useEffect, useState } from "react";
import LoadingScreen from "./LoadingScreen";

export default function RootLayout() {
  const [loaded, setLoaded] = useState(false);
  const navReady = useRootNavigationState();

  useEffect(() => {
    if (loaded && navReady?.key) {
      router.replace("/LoginPage");
    }
  }, [loaded, navReady]);

  if (!loaded) {
    return <LoadingScreen onFinish={() => setLoaded(true)} />;
  }

  return <Slot />;
}
