import { NativeTabs } from 'expo-router/native-tabs';
import { Platform, Text } from 'react-native';
import { Tabs } from 'expo-router/js-tabs';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  let isModernIOS = false;
  if (Platform.OS === 'ios') {
    const version = parseInt(String(Platform.Version), 10);
    isModernIOS = version >= 26;
  }
  return (
    isModernIOS ? <NativeTabs
      tintColor="white"
      backgroundColor="#2468C1"
      indicatorColor="rgba(255, 211, 61, 0.2)"
      rippleColor="rgba(255, 211, 61, 0.3)"
      labelStyle={{
        fontSize: 10,
      }}
    >
      <NativeTabs.Trigger name="expense-tracker">
        <NativeTabs.Trigger.Label>Expenses</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'creditcard', selected: 'creditcard.fill' }}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="budget-builder">
        <NativeTabs.Trigger.Label>Budgets</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'chart.pie', selected: 'chart.pie.fill' }}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="savings-planner">
        <NativeTabs.Trigger.Label>Savings</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'dollarsign.circle', selected: 'dollarsign.circle.fill' }}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'person', selected: 'person.fill' }}
        />
      </NativeTabs.Trigger>
    </NativeTabs>:<Tabs
      screenOptions={{
        tabBarActiveTintColor: 'black',
        tabBarInactiveTintColor: 'black',
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="expense-tracker"
        options={{
          title: 'Expenses',
          tabBarIcon: ({ focused }) => (
            <Ionicons name={focused ? 'card' : 'card-outline'} size={24} color="black" />
          ),
        }}
      />
      <Tabs.Screen
        name="budget-builder"
        options={{
          title: 'Budgets',
          tabBarIcon: ({ focused }) => (
            <Ionicons name={focused ? 'pie-chart' : 'pie-chart-outline'} size={24} color="black" />
          ),
        }}
      />
      <Tabs.Screen
        name="savings-planner"
        options={{
          title: 'Savings',
          tabBarIcon: ({ focused }) => (
            <Ionicons name={focused ? 'cash' : 'cash-outline'} size={24} color="black" />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <Ionicons name={focused ? 'person' : 'person-outline'} size={24} color="black" />
          ),
        }}
      />
    </Tabs>
  );
}