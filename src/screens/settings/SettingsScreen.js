import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Switch,
    TouchableOpacity,
    ScrollView,
    Alert,
} from 'react-native';

const SettingsScreen = ({ navigation }) => {
    const [darkMode, setDarkMode] = useState(false);
    const [notifications, setNotifications] = useState(true);
    const [autoSave, setAutoSave] = useState(true);
    const [language, setLanguage] = useState('English');

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    onPress: () => {
                        // Clear user data here
                        navigation.navigate('Login');
                    },
                    style: 'destructive'
                },
            ],
            { cancelable: true }
        );
    };

    const handleClearCache = () => {
        Alert.alert(
            'Clear Cache',
            'This will clear all cached data. Continue?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Clear',
                    onPress: () => {
                        Alert.alert('Success', 'Cache cleared successfully');
                    }
                },
            ]
        );
    };

    const handleLanguageChange = () => {
        Alert.alert(
            'Change Language',
            'Select your preferred language',
            [
                { text: 'English', onPress: () => setLanguage('English') },
                { text: 'Spanish', onPress: () => setLanguage('Spanish') },
                { text: 'French', onPress: () => setLanguage('French') },
                { text: 'Cancel', style: 'cancel' },
            ]
        );
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>App Settings</Text>

                <View style={styles.settingItem}>
                    <View style={styles.settingInfo}>
                        <Text style={styles.settingLabel}>Dark Mode</Text>
                        <Text style={styles.settingDescription}>Enable dark theme</Text>
                    </View>
                    <Switch
                        value={darkMode}
                        onValueChange={setDarkMode}
                        trackColor={{ false: '#767577', true: '#007AFF' }}
                        thumbColor={darkMode ? '#fff' : '#f4f3f4'}
                    />
                </View>

                <View style={styles.settingItem}>
                    <View style={styles.settingInfo}>
                        <Text style={styles.settingLabel}>Notifications</Text>
                        <Text style={styles.settingDescription}>Receive push notifications</Text>
                    </View>
                    <Switch
                        value={notifications}
                        onValueChange={setNotifications}
                        trackColor={{ false: '#767577', true: '#007AFF' }}
                        thumbColor={notifications ? '#fff' : '#f4f3f4'}
                    />
                </View>

                <View style={styles.settingItem}>
                    <View style={styles.settingInfo}>
                        <Text style={styles.settingLabel}>Auto-Save</Text>
                        <Text style={styles.settingDescription}>Automatically save changes</Text>
                    </View>
                    <Switch
                        value={autoSave}
                        onValueChange={setAutoSave}
                        trackColor={{ false: '#767577', true: '#007AFF' }}
                        thumbColor={autoSave ? '#fff' : '#f4f3f4'}
                    />
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>General</Text>

                <TouchableOpacity style={styles.settingItem} onPress={handleLanguageChange}>
                    <View style={styles.settingInfo}>
                        <Text style={styles.settingLabel}>Language</Text>
                        <Text style={styles.settingDescription}>App display language</Text>
                    </View>
                    <Text style={styles.settingValue}>{language} ›</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.settingItem} onPress={() => {}}>
                    <View style={styles.settingInfo}>
                        <Text style={styles.settingLabel}>Font Size</Text>
                        <Text style={styles.settingDescription}>Adjust text size</Text>
                    </View>
                    <Text style={styles.settingValue}>Medium ›</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Data & Storage</Text>

                <TouchableOpacity style={styles.settingItem} onPress={handleClearCache}>
                    <View style={styles.settingInfo}>
                        <Text style={styles.settingLabel}>Clear Cache</Text>
                        <Text style={styles.settingDescription}>Free up storage space</Text>
                    </View>
                    <Text style={styles.settingValue}>›</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.settingItem} onPress={() => {}}>
                    <View style={styles.settingInfo}>
                        <Text style={styles.settingLabel}>Download Quality</Text>
                        <Text style={styles.settingDescription}>Set default download quality</Text>
                    </View>
                    <Text style={styles.settingValue}>High ›</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>About</Text>

                <TouchableOpacity style={styles.settingItem} onPress={() => {}}>
                    <View style={styles.settingInfo}>
                        <Text style={styles.settingLabel}>Version</Text>
                        <Text style={styles.settingDescription}>App version information</Text>
                    </View>
                    <Text style={styles.settingValue}>1.0.0</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.settingItem} onPress={() => {}}>
                    <View style={styles.settingInfo}>
                        <Text style={styles.settingLabel}>Terms of Service</Text>
                        <Text style={styles.settingDescription}>Read our terms</Text>
                    </View>
                    <Text style={styles.settingValue}>›</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.settingItem} onPress={() => {}}>
                    <View style={styles.settingInfo}>
                        <Text style={styles.settingLabel}>Privacy Policy</Text>
                        <Text style={styles.settingDescription}>How we handle your data</Text>
                    </View>
                    <Text style={styles.settingValue}>›</Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>

            <View style={styles.footer}>
                <Text style={styles.footerText}>Mobile App Final Project</Text>
                <Text style={styles.footerText}>© 2024 All Rights Reserved</Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    section: {
        backgroundColor: 'white',
        marginVertical: 10,
        paddingVertical: 15,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#e0e0e0',
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
        marginBottom: 10,
        marginHorizontal: 20,
        textTransform: 'uppercase',
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderBottomWidth: 0.5,
        borderBottomColor: '#f0f0f0',
    },
    settingInfo: {
        flex: 1,
        marginRight: 10,
    },
    settingLabel: {
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
        marginBottom: 2,
    },
    settingDescription: {
        fontSize: 13,
        color: '#666',
    },
    settingValue: {
        fontSize: 16,
        color: '#999',
    },
    logoutButton: {
        backgroundColor: '#FF3B30',
        marginHorizontal: 20,
        marginTop: 30,
        marginBottom: 20,
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    logoutText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    footer: {
        alignItems: 'center',
        marginBottom: 30,
    },
    footerText: {
        fontSize: 12,
        color: '#999',
        marginVertical: 2,
    },
});

export default SettingsScreen;