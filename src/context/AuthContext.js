import React, { createContext, useState, useEffect } from 'react';
import mockDb from '../utils/mockDb';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // async function init() {
        //     await mockDb.seedIfEmpty();
        //     const raw = await AsyncStorage.getItem('@ansl_current_user');
        //     if (raw) setUser(JSON.parse(raw));
        //     setLoading(false);
        // }
        // init();
    }, []);

    async function signup({ email, password, role, name }) {
        const newUser = await mockDb.createUser({ email, password, role, name });
        await AsyncStorage.setItem('@ansl_current_user', JSON.stringify(newUser));
        setUser(newUser);
        return newUser;
    }

    async function login({ email, password }) {
        // const validated = await mockDb.validateUser(email, password);
        // if (!validated) throw new Error('Invalid credentials');
        // await AsyncStorage.setItem('@ansl_current_user', JSON.stringify(validated));
        // setUser(validated);
        // return validated;
    }

    async function logout() {
        await AsyncStorage.removeItem('@ansl_current_user');
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
