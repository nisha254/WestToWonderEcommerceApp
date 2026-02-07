import AsyncStorage from '@react-native-async-storage/async-storage';

export async function saveJSON(key, value) {
    try {
        await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.warn('saveJSON error', e);
    }
}

export async function loadJSON(key, fallback = null) {
    try {
        const v = await AsyncStorage.getItem(key);
        if (v != null) return JSON.parse(v);
    } catch (e) {
        console.warn('loadJSON error', e);
    }
    return fallback;
}

export async function removeItem(key) {
    try {
        await AsyncStorage.removeItem(key);
    } catch (e) {
        console.warn('removeItem error', e);
    }
}
