import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons/static';
import { Ionicons } from '@react-native-vector-icons/ionicons/static';

import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import NewPickupScreen from '../screens/NewPickupScreen';
import ViewPickupScreen from '../screens/ViewPickupScreen';
import PickupDetailsScreen from '../screens/PickupDetailsScreen';
import EditPickupDetailsScreen from '../screens/EditPickupDetailsScreen';
import ReceiverPickupRequestsScreen from '../screens/ReceiverPickupRequestsScreen';
import { colors } from '../styles/theme';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const HomeTabIcon = ({ color, size }) => (
  <MaterialDesignIcons name="home" color={color} size={size} />
);

const ProfileTabIcon = ({ color, size }) => (
  <Ionicons name="person-sharp" color={color} size={size} />
);

const HomeStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: colors.surface,
        elevation: 0,
        shadowOpacity: 0,
      },
      headerTintColor: colors.green,
      headerTitleStyle: {
        color: colors.greenDark,
        fontFamily: 'Lato-Regular',
        fontWeight: '700',
      },
      headerTitleAlign: 'center',
      contentStyle: { backgroundColor: colors.page },
    }}>
    <Stack.Screen
      name="Dashboard"
      component={HomeScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="NewPickup"
      component={NewPickupScreen}
      options={{
        headerTitle: 'New Pickup',
        headerBackTitleVisible: false,
        headerTitleAlign: 'center',
      }}
    />
    <Stack.Screen
      name="ViewPickup"
      component={ViewPickupScreen}
      options={{
        headerTitle: 'Pickup History',
        headerBackTitleVisible: false,
        headerTitleAlign: 'center',
      }}
    />
    <Stack.Screen
      name="PickupDetails"
      component={PickupDetailsScreen}
      options={{
        headerTitle: 'Pickup Details',
        headerBackTitleVisible: false,
        headerTitleAlign: 'center',
      }}
    />
    <Stack.Screen
      name="EditPickupDetails"
      component={EditPickupDetailsScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="ReceiverPickups"
      component={ReceiverPickupRequestsScreen}
      options={{
        headerTitle: 'Pickup Requests by Location',
        headerTitleAlign: 'center',
      }}
    />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="userProfile"
      component={ProfileScreen}
      options={{
        headerShown: false,
      }}
    />
  </Stack.Navigator>
);

const AppStack = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.green,
        tabBarInactiveTintColor: '#87938a',
        tabBarStyle: {
          height: 62,
          paddingTop: 6,
          paddingBottom: 7,
          borderTopColor: colors.border,
          backgroundColor: colors.surface,
        },
        tabBarLabelStyle: {
          fontFamily: 'Lato-Regular',
          fontSize: 11,
          fontWeight: '600',
        },
      }}>
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          headerShown: false,
          tabBarIcon: HomeTabIcon,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStack}
        options={{
          headerShown: false,
          tabBarIcon: ProfileTabIcon,
        }}
      />
    </Tab.Navigator>
  );
};

export default AppStack;