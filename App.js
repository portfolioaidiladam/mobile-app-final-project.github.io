import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {Button, StyleSheet, TouchableOpacity, View} from 'react-native';
import { Text } from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';




/*

import React from 'react';
import { View, Text, StyleSheet, Button, ScrollView } from 'react-native';

export default function App() {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Mobile App Final Project</Text>
                <Text style={styles.subtitle}>Welcome!</Text>
                <Button title="Login" onPress={() => console.log('Login')} />
                <View style={{ marginTop: 10 }}>
                    <Button title="Sign Up" onPress={() => console.log('Signup')} />
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    content: {
        padding: 20,
        marginTop: 100,
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 30,
    },
});
*/

// Import Screens
import SignupScreen from './src/screens/auth/SignupScreen';
import LoginScreen from './src/screens/auth/LoginScreen';
import HomeScreen from './src/screens/main/HomeScreen';
import DetailScreen from './src/screens/main/DetailScreen';
import FavoritesScreen from './src/screens/main/FavoritesScreen';
import SettingsMenu from './src/screens/settings/SettingsMenu';
import SettingsScreen from './src/screens/settings/SettingsScreen';
import NotificationSettings from './src/screens/settings/NotificationSettings';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Main Tab Navigator
const MainTabs = () => {
    return (
        <Tab.Navigator>
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={({ navigation }) => ({
                    headerRight: () => (
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Settings')}
                            style={{ marginRight: 15 }}
                        >
                            <Icon name="settings-outline" size={24} />
                        </TouchableOpacity>
                    ),
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="home-outline" size={size} color={color} />
                    ),
                })}
            />
            <Tab.Screen
                name="Favorites"
                component={FavoritesScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="heart-outline" size={size} color={color} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

// Main App Navigator
const App = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Login">
                <Stack.Screen
                    name="Login"
                    component={LoginScreen}
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="Signup"
                    component={SignupScreen}
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="MainTabs"
                    component={MainTabs}
                    options={{ headerShown: false }}
                />
                <Stack.Screen name="Detail" component={DetailScreen} />
                <Stack.Screen name="Settings" component={SettingsMenu} />
                <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
                <Stack.Screen name="NotificationSettings" component={NotificationSettings} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default App;
