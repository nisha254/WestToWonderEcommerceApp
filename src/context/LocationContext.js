import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const LocationContext = createContext({ location: null, setLocation: () => {} });

export function LocationProvider({ children }) {
    const [location, setLocationState] = useState(null);

    useEffect(() => {
        (async () => {
            try {
                const raw = await AsyncStorage.getItem('@user_location');
                if (raw) setLocationState(JSON.parse(raw));
            } catch (e) {
                // ignore
            }
        })();
    }, []);

    const setLocation = async (val) => {
        setLocationState(val);
        try {
            await AsyncStorage.setItem('@user_location', JSON.stringify(val));
        } catch (e) {
            // ignore
        }
    };

    return <LocationContext.Provider value={{ location, setLocation }}>{children}</LocationContext.Provider>;
}
