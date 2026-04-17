import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import CaregiverScreen from '../screens/Caregiver';

export type CaregiverStackParamList = {
  CaregiverHome: undefined;
};

const Stack = createStackNavigator<CaregiverStackParamList>();

/**
 * Caregiver mode navigator.
 *
 * A separate experience within the app for the person supporting the amputee.
 * 82%+ of lower-limb amputation caregivers are female. Most work full-time,
 * earn <R1,001/month. Caregiver support significantly predicts amputee life
 * satisfaction and depression outcomes.
 *
 * Content: stump care, transfer techniques, fall prevention, emotional support,
 * caregiver self-care, peer voice from another caregiver.
 */
export default function CaregiverNavigator(): React.JSX.Element {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="CaregiverHome" component={CaregiverScreen} />
    </Stack.Navigator>
  );
}
