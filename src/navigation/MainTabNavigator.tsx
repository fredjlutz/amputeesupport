import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import JourneyScreen from '../screens/Journey';
import DailyStackNavigator from './DailyStackNavigator';
import ExerciseLibraryScreen from '../screens/ExerciseLibrary';
import MentalHealthScreen from '../screens/MentalHealth';
import SettingsScreen from '../screens/Settings';

export type MainTabParamList = {
  Journey: undefined;
  Daily: undefined;   // renders DailyStackNavigator (Home + History)
  Exercises: undefined;
  MentalHealth: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

/**
 * Bottom tab navigator for the main user flow.
 *
 * Design principles applied:
 * - Icon-based navigation (no reading required — Principle 2)
 * - Large touch targets min 48dp (one-handed operation — Principle 12)
 * - 5 tabs covers core daily loop and exploration without deep nesting
 *
 * Mirror therapy, skin care, fall prevention, and escalation are
 * accessed from within the relevant tab screens to keep the tab bar
 * focused on the daily habit loop.
 */
export default function MainTabNavigator(): React.JSX.Element {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {height: 64},
        tabBarIconStyle: {marginTop: 4},
        tabBarLabelStyle: {fontSize: 11, marginBottom: 6},
      }}>
      <Tab.Screen
        name="Journey"
        component={JourneyScreen}
        options={{tabBarLabel: 'Journey'}}
      />
      <Tab.Screen
        name="Daily"
        component={DailyStackNavigator}
        options={{tabBarLabel: 'Daily'}}
      />
      <Tab.Screen
        name="Exercises"
        component={ExerciseLibraryScreen}
        options={{tabBarLabel: 'Exercises'}}
      />
      <Tab.Screen
        name="MentalHealth"
        component={MentalHealthScreen}
        options={{tabBarLabel: 'Wellbeing'}}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{tabBarLabel: 'Settings'}}
      />
    </Tab.Navigator>
  );
}
