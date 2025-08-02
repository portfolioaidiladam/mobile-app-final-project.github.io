import * as Notifications from 'expo-notifications';

export const setupNotifications = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
        alert('Failed to get push token for push notification!');
        return;
    }
};

export const sendTestNotification = async () => {
    await Notifications.scheduleNotificationAsync({
        content: {
            title: "Test Notification",
            body: 'This is a test notification from the app!',
        },
        trigger: { seconds: 2 },
    });
};