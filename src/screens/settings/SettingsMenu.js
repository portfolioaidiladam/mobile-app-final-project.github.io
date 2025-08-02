import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const SettingsMenu = ({ navigation }) => {
    const menuItems = [
        { title: 'Profile', screen: 'Profile' },
        { title: 'Notifications', screen: 'NotificationSettings' },
        { title: 'Privacy', screen: 'Privacy' },
        { title: 'About', screen: 'About' }
    ];

    return (
        <View style={{ padding: 20 }}>
            {menuItems.map((item, index) => (
                <TouchableOpacity
                    key={index}
                    onPress={() => navigation.navigate(item.screen)}
                    style={{ paddingVertical: 15, borderBottomWidth: 1 }}
                >
                    <Text>{item.title}</Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

export default SettingsMenu;