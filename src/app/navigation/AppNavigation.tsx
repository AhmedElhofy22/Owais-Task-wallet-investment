import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ROUTES, navTheme } from "@/constants/navigation";
import { RootStackParamList, TabParamList } from "@/interfaces/navigation";
import Home from "@/screens/Home";
import Wallet from "@/screens/Wallet";
import OpportunityDetail from "@/screens/OpportunityDetail";
import Header from "@/components/core/Header/Header";
import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import { colors } from "@/constants/colors";

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const AppTabs = () => {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name={ROUTES.HOME}
        component={Home}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="home" size={size} color={color} />
          ),
          tabBarActiveTintColor: colors.primary,
        }}
      />
      <Tab.Screen
        name={ROUTES.WALLET}
        component={Wallet}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="wallet-outline" size={size} color={color} />
          ),
          tabBarActiveTintColor: colors.primary,
          headerShown: true,
          header: (props) => (
            <Header
              {...(props as any)}
              options={{ ...props.options, title: "Wallet" }}
            />
          ),
          title: "Wallet",
        }}
      />
    </Tab.Navigator>
  );
};

export default function AppNavigation() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name={ROUTES.APP_TABS} component={AppTabs} />
        <Stack.Screen
          name={ROUTES.OPPORTUNITY_DETAIL}
          component={OpportunityDetail}
          options={{
            headerShown: true,
            header: (props) => <Header {...props} />,
            title: "Opportunity Details",
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
