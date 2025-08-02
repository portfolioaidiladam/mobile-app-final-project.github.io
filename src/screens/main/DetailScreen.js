import React from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';
import { saveToStorage, getFromStorage } from '../../services/storage';

const DetailScreen = ({ route, navigation }) => {
    const { item } = route.params;

    const handleSaveToFavorites = async () => {
        try {
            // Get existing favorites
            const existingFavorites = await getFromStorage('favorites') || [];

            // Check if already in favorites
            const isAlreadyFavorite = existingFavorites.some(fav => fav.id === item.id);

            if (isAlreadyFavorite) {
                Alert.alert('Info', 'This item is already in your favorites!');
                return;
            }

            // Add to favorites
            const updatedFavorites = [...existingFavorites, item];
            await saveToStorage('favorites', updatedFavorites);

            Alert.alert('Success', 'Added to favorites!');
        } catch (error) {
            Alert.alert('Error', 'Failed to save to favorites');
        }
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.body}>{item.body}</Text>

                <TouchableOpacity
                    style={styles.favoriteButton}
                    onPress={handleSaveToFavorites}
                >
                    <Text style={styles.buttonText}>Add to Favorites</Text>
                </TouchableOpacity>

                <View style={styles.metadata}>
                    <Text style={styles.metaText}>Post ID: {item.id}</Text>
                    <Text style={styles.metaText}>User ID: {item.userId}</Text>
                </View>
            </View>
        </ScrollView>
    );
};