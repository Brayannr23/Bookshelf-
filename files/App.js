// ============================================================
// App.js — Entry point & Navigator setup
// This file sets up React Navigation's stack navigator.
// Each screen is registered here with its name and component.
// ============================================================

import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import LoginScreen      from './screens/LoginScreen';
import BookListScreen   from './screens/BookListScreen';
import SearchScreen     from './screens/SearchScreen';
import BookDetailScreen from './screens/BookDetailScreen';

import { COLORS, FONTS } from './styles';

// ── Navigator instances ───────────────────────────────────
// Stack: used for screens that push on top of each other (with back button)
// Tab: used for the main bottom tab bar (BookList ↔ Search)

const Stack = createNativeStackNavigator();
const Tab   = createBottomTabNavigator();

// ── MainTabs ─────────────────────────────────────────────
// The bottom tab navigator shown after login.
// Contains BookList and Search as sibling tabs.

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        // Tab bar appearance
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
          paddingBottom: 6,
          height: 58,
        },
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.textDim,
        tabBarLabelStyle: {
          fontFamily: FONTS.body,
          fontSize: 11,
          fontWeight: '600',
        },

        // Header appearance
        headerStyle: { backgroundColor: COLORS.surface },
        headerTintColor: COLORS.text,
        headerTitleStyle: {
          fontFamily: FONTS.display,
          fontWeight: '700',
          fontSize: 18,
        },
        headerShadowVisible: false,
      }}
    >
      <Tab.Screen
        name="BookList"
        component={BookListScreen}
        options={{
          title: 'BookShelf',
          tabBarLabel: 'Browse',
          tabBarIcon: ({ color }) => (
            // Simple emoji icon for the tab bar
            <React.Fragment>
              {/* In a real app you'd use a proper icon library like @expo/vector-icons */}
              <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
            </React.Fragment>
          ),
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          title: 'Search Books',
          tabBarLabel: 'Search',
        }}
      />
    </Tab.Navigator>
  );
}

// ── Root Stack ────────────────────────────────────────────
// The outermost stack navigator.
// Login is the first screen. After login, MainTabs takes over.
// BookDetail sits on top of the stack so it can be pushed from
// either the Browse or Search tab.

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.surface },
          headerTintColor: COLORS.text,
          headerTitleStyle: {
            fontFamily: FONTS.display,
            fontWeight: '700',
          },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: COLORS.bg },
        }}
      >
        {/* Login — no header needed, the screen has its own design */}
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />

        {/* Main app — the tab navigator lives here */}
        <Stack.Screen
          name="Main"
          component={MainTabs}
          options={{ headerShown: false }}
        />

        {/* Detail screen — pushed on top of either tab */}
        <Stack.Screen
          name="BookDetail"
          component={BookDetailScreen}
          // Dynamic title pulled from the book passed in params
          options={({ route }) => ({
            title: route.params?.book?.title ?? 'Book Detail',
            headerBackTitle: 'Back',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
