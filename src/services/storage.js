// import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveToStorage = async (key, value) => {
    try {
        const jsonValue = JSON.stringify(value);
        await AsyncStorage.setItem(key, jsonValue);
        return true;
    } catch (error) {
        console.error('Storage Save Error:', error);
        return false;
    }
};

export const getFromStorage = async (key) => {
    try {
        const jsonValue = await AsyncStorage.getItem(key);
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
        console.error('Storage Get Error:', error);
        return null;
    }
};

export const removeFromStorage = async (key) => {
    try {
        await AsyncStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error('Storage Remove Error:', error);
        return false;
    }
};