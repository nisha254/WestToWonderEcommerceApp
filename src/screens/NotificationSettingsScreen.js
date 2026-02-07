import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

const notificationSettings = [
    { id: '1', title: 'New Messages', description: 'Get notified when you receive new messages', icon: 'chatbubble-ellipses', defaultValue: true },
    { id: '2', title: 'Price Drops', description: 'Alert when prices drop on saved items', icon: 'trending-down', defaultValue: true },
    { id: '3', title: 'Offer Updates', description: 'Notifications about offer status changes', icon: 'hand-right', defaultValue: true },
    { id: '4', title: 'New Listings', description: 'Alerts for new items in your categories', icon: 'star', defaultValue: true },
    { id: '5', title: 'Account Activity', description: 'Important account security alerts', icon: 'shield-checkmark', defaultValue: true },
    { id: '6', title: 'Reviews & Feedback', description: 'When someone reviews your listings', icon: 'star-half', defaultValue: false },
    { id: '7', title: 'Promotional Offers', description: 'Special deals and promotions', icon: 'gift', defaultValue: false },
    { id: '8', title: 'Weekly Digest', description: 'Weekly summary of activities', icon: 'document', defaultValue: false },
];

export default function NotificationSettingsScreen({ navigation }) {
    const [settings, setSettings] = useState(
        notificationSettings.reduce((acc, item) => ({
            ...acc,
            [item.id]: item.defaultValue
        }), {})
    );

    const toggleSetting = (id) => {
        setSettings(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const enabledCount = Object.values(settings).filter(Boolean).length;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.title}>Notifications</Text>
                <View style={{ width: 24 }} />
            </View>

            <View style={styles.statsCard}>
                <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{enabledCount}</Text>
                    <Text style={styles.statLabel}>Enabled</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{notificationSettings.length - enabledCount}</Text>
                    <Text style={styles.statLabel}>Disabled</Text>
                </View>
            </View>

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Notification Preferences</Text>
            </View>

            <FlatList
                data={notificationSettings}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 8 }}
                renderItem={({ item }) => (
                    <View style={styles.settingItem}>
                        <View style={[styles.iconBox, { backgroundColor: (settings[item.id] ? COLORS.mediumGreen : '#999') + '20' }]}>
                            <Ionicons name={item.icon} size={20} color={settings[item.id] ? COLORS.mediumGreen : '#999'} />
                        </View>
                        <View style={styles.settingContent}>
                            <Text style={styles.settingTitle}>{item.title}</Text>
                            <Text style={styles.settingDesc}>{item.description}</Text>
                        </View>
                        <Switch
                            value={settings[item.id]}
                            onValueChange={() => toggleSetting(item.id)}
                            trackColor={{ false: '#ddd', true: COLORS.mediumGreen + '40' }}
                            thumbColor={settings[item.id] ? COLORS.mediumGreen : '#f0f0f0'}
                        />
                    </View>
                )}
                ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
            />

            <View style={styles.footer}>
                <View style={styles.footerCard}>
                    <Ionicons name="information-circle" size={20} color={COLORS.mediumGreen} />
                    <Text style={styles.footerText}>
                        You can manage notification preferences at any time. Critical account alerts cannot be disabled.
                    </Text>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        backgroundColor: '#fff',
    },
    title: { fontSize: 18, fontWeight: '700', color: '#333' },
    statsCard: {
        backgroundColor: '#fff',
        marginHorizontal: 16,
        marginVertical: 12,
        borderRadius: 8,
        paddingVertical: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    statItem: { alignItems: 'center', flex: 1 },
    statNumber: { fontSize: 24, fontWeight: '700', color: COLORS.mediumGreen },
    statLabel: { fontSize: 11, color: '#999', marginTop: 4 },
    divider: { width: 1, height: 40, backgroundColor: '#f0f0f0', marginHorizontal: 20 },
    sectionHeader: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 },
    sectionTitle: { fontSize: 14, fontWeight: '700', color: '#333' },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 12,
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    iconBox: { width: 44, height: 44, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
    settingContent: { flex: 1 },
    settingTitle: { fontSize: 13, fontWeight: '600', color: '#333' },
    settingDesc: { fontSize: 11, color: '#999', marginTop: 2 },
    footer: { paddingHorizontal: 16, paddingVertical: 16 },
    footerCard: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        borderWidth: 1,
        borderColor: '#e8f8f9',
    },
    footerText: { fontSize: 12, color: '#666', flex: 1, lineHeight: 18 },
});
