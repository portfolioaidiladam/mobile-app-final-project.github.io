import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    Switch,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';
import * as Notifications from 'expo-notifications';

const NotificationSettings = () => {
    const [notificationsEnabled, setNotificationsEnabled] = useState(false);

    useEffect(() => {
        checkNotificationPermissions();
    }, []);

    const checkNotificationPermissions = async () => {
        const { status } = await Notifications.getPermissionsAsync();
        setNotificationsEnabled(status === 'granted');
    };

    const toggleNotifications = async (value) => {
        if (value) {
            const { status } = await Notifications.requestPermissionsAsync();
            if (status === 'granted') {
                setNotificationsEnabled(true);
                Alert.alert('Success', 'Notifications enabled!');
            } else {
                Alert.alert('Error', 'Permission to send notifications was denied');
            }
        } else {
            setNotificationsEnabled(false);
        }
    };

    const sendTestNotification = async () => {
        if (!notificationsEnabled) {
            Alert.alert('Error', 'Please enable notifications first');
            return;
        }

        await Notifications.scheduleNotificationAsync({
            content: {
                title: 'Test Notification 🎉',
                body: 'This is a test notification from your app!',
                data: { test: true },
            },
            trigger: { seconds: 2 },
        });

        Alert.alert('Success', 'Test notification will appear in 2 seconds');
    };

    return (
        <View style={styles.container}>
            <View style={styles.settingRow}>
                <Text style={styles.settingLabel}>Enable Notifications</Text>
                <Switch
                    value={notificationsEnabled}
                    onValueChange={toggleNotifications}
                />
            </View>

            <TouchableOpacity
                style={styles.testButton}
                onPress={sendTestNotification}
            >
                <Text style={styles.buttonText}>Send Test Notification</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    settingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        marginBottom: 20,
    },
    settingLabel: {
        fontSize: 18,
    },
    testButton: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
});