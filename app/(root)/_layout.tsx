import { useAuth } from "@clerk/expo";
import { Redirect,Slot } from "expo-router";

export default function RootLayout() {
  const { isSignedIn,isLoaded } = useAuth();

  //sync clerk user -> Subabase 

 if (!isLoaded) {
    return null; // or a loading indicator
  }

  if (!isSignedIn) {
    return < Redirect href="/sign-in" />;
  }

  return <Slot />;
}