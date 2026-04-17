import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import MainTabNavigator from './MainTabNavigator';
import CaregiverNavigator from './CaregiverNavigator';
import SkinCareScreen from '../screens/SkinCare';
import FallPreventionScreen from '../screens/FallPrevention';
import MirrorTherapyScreen from '../screens/MirrorTherapy';
import EscalationScreen from '../screens/Escalation';
import ExerciseDetailScreen from '../screens/ExerciseDetail';
import {COLORS} from '../constants/colors';

export type RootStackParamList = {
  Main: undefined;
  Caregiver: undefined;
  SkinCare: undefined;
  FallPrevention: undefined;
  MirrorTherapy: undefined;
  Escalation: undefined;
  ExerciseDetail: {
    id: string;
    title: string;
    why: string;
    durationMinutes: number;
    videoSource?: string;
  };
};

const Stack = createStackNavigator<RootStackParamList>();

const HEADER_OPTS = {
  headerTintColor: COLORS.primary,
  headerTitleStyle: {fontWeight: '700' as const},
  headerStyle: {elevation: 0, shadowOpacity: 0},
};

export default function AppNavigator(): React.JSX.Element {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Main" component={MainTabNavigator} />
      <Stack.Screen name="Caregiver" component={CaregiverNavigator} />
      <Stack.Screen
        name="SkinCare"
        component={SkinCareScreen}
        options={{...HEADER_OPTS, headerShown: true, title: 'Skin & Stump Care'}}
      />
      <Stack.Screen
        name="FallPrevention"
        component={FallPreventionScreen}
        options={{...HEADER_OPTS, headerShown: true, title: 'Fall Prevention'}}
      />
      <Stack.Screen
        name="MirrorTherapy"
        component={MirrorTherapyScreen}
        options={{...HEADER_OPTS, headerShown: true, title: 'Mirror Therapy'}}
      />
      <Stack.Screen
        name="Escalation"
        component={EscalationScreen}
        options={{...HEADER_OPTS, headerShown: true, title: 'Symptom Guide'}}
      />
      <Stack.Screen
        name="ExerciseDetail"
        component={ExerciseDetailScreen}
        options={({route}) => ({
          ...HEADER_OPTS,
          headerShown: true,
          title: route.params.title,
        })}
      />
    </Stack.Navigator>
  );
}
