import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import Navigation from './src/navigation';
import { AuthProvider } from './src/context/AuthContext';
import { LocationProvider } from './src/context/LocationContext';

export default function App() {
    return (
        <AuthProvider>
            <LocationProvider>
                <Navigation />
                <StatusBar style="auto" />
            </LocationProvider>
        </AuthProvider>
    );
}
