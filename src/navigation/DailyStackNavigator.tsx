import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import DailyMonitoringScreen from '../screens/DailyMonitoring';
import HistoryScreen from '../screens/DailyMonitoring/HistoryScreen';

export type DailyStackParamList = {
  DailyHome: undefined;
  DailyHistory: undefined;
};

const Stack = createStackNavigator<DailyStackParamList>();

/**
 * Stack navigator for the Daily tab.
 * Allows pushing to HistoryScreen without leaving the tab.
 */
export default function DailyStackNavigator(): React.JSX.Element {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="DailyHome" component={DailyMonitoringScreen} />
      <Stack.Screen name="DailyHistory" component={HistoryScreen} />
    </Stack.Navigator>
  );
}
