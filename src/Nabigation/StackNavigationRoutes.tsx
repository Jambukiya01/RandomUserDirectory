import { createStackNavigator } from "@react-navigation/stack"
import { NavigationContainer } from "@react-navigation/native"
import { Image, Text, TouchableOpacity, View } from "react-native"
import Home from "../Screens/Home"
import Profile from "../Screens/Profile"
import { goBack, navigationRef } from "./Navigation"
import ProfileDetail from "../Screens/ProfileDetail"
import SavedUsers from "../Screens/SavedUsers"
import HeaderLeft from "../Component/headerLeft"

const Stack = createStackNavigator()


const StackNavigationRoutes = () => {
    return (
        <NavigationContainer ref={navigationRef}>
            <Stack.Navigator initialRouteName="Home"
                screenOptions={{ headerTintColor: "red" }}
            >
                <Stack.Screen name="Home"
                    component={Home}
                    options={{ headerShown: false }} />
                <Stack.Screen name="Profile"
                    component={Profile}
                    options={{ headerLeft: () => <HeaderLeft /> }} />
                <Stack.Screen name="ProfileDetail"
                    component={ProfileDetail}
                    options={{ title: "Profile Detail", headerLeft: () => <HeaderLeft /> }} />
                <Stack.Screen name="SavedUsers"
                    component={SavedUsers}
                    options={{ title: "Saved Users", headerLeft: () => <HeaderLeft /> }} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default StackNavigationRoutes
