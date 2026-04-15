import React from 'react';
import { NavigationContainer } from '@react-navigation/native'; // [cite: 18]
import { createNativeStackNavigator } from '@react-navigation/native-stack'; // [cite: 19]

// Import your custom screens [cite: 20, 21, 22]
import RegisterScreen from './screens/RegisterScreen';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import CameraScreen from './screens/CameraScreen';

const Stack = createNativeStackNavigator(); // [cite: 23]

export default function App() {
  return (
    <NavigationContainer>
      {/* headerShown: false hides the default top bar for a cleaner UI [cite: 27] */}
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ animation: 'fade' }} />
        <Stack.Screen name="Profile" component={ProfileScreen} options={{ animation: 'fade' }} />
        <Stack.Screen name="Camera" component={CameraScreen} options={{ animation: 'slide_from_bottom' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}