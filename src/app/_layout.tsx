import "../global.css";
import { ClerkProvider } from '@clerk/clerk-expo';
import { Slot, Stack, Tabs } from "expo-router";
import { tokenCache } from '@clerk/clerk-expo/token-cache'
// import AntDesign from "@expo/vector-icons/AntDesign";


export default function Layout() {
  return (

    <ClerkProvider tokenCache={tokenCache}>
      <Slot />
    </ClerkProvider>

    // <Tabs>
    //   <Tabs.Screen
    //     name="index"
    //     options={{
    //       title: "Home",
    //       headerShown: false,
    //       tabBarIcon: ({ color, size }) => (
    //         <AntDesign name="home" color={color} size={size} />
    //       ),
    //     }}
    //   />
    //   <Tabs.Screen
    //     name="profile"
    //     options={{
    //       title: "Profile",
    //       headerShown: false,
    //       tabBarIcon: ({ color, size }) => (
    //         <AntDesign name="user" color={color} size={size} />
    //       ),
    //     }}
    //   />
    //   <Tabs.Screen
    //     name="history"
    //     options={{
    //       title: "History",
    //       headerShown: false,
    //       tabBarIcon: ({ color, size }) => (
    //         <AntDesign name="clockcircle" color={color} size={size} />
    //       ),
    //     }}
    //   />
    // </Tabs>
    
  )
}


// Slot does not stack the pages it just shows the next page in line
    
    // <Tabs>
    //   <Tabs.Screen
    //     name="index"
    //     options={{
    //       title: "Home",
    //       headerShown: false,
    //       tabBarIcon: ({ color, size }) => (
    //         <AntDesign name="home" color={color} size={size} />
    //       ),
    //     }}
    //   />
    //   <Tabs.Screen
    //     name="profile"
    //     options={{
    //       title: "Profile",
    //       headerShown: false,
    //       tabBarIcon: ({ color, size }) => (
    //         <AntDesign name="user" color={color} size={size} />
    //       ),
    //     }}
    //   />
    //   <Tabs.Screen
    //     name="history"
    //     options={{
    //       title: "History",
    //       headerShown: false,
    //       tabBarIcon: ({ color, size }) => (
    //         <AntDesign name="clockcircle" color={color} size={size} />
    //       ),
    //     }}
    //   />
    // </Tabs>