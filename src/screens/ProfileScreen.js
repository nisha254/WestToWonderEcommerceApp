import React, { useState, useContext, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Switch, Alert, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';
import { COLORS } from '../theme';
import mockDb from '../utils/mockDb';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen({ navigation }) {
    const [darkMode, setDarkMode] = useState(false);
    const { user, logout } = useContext(AuthContext);

    const menuItems = [
        { icon: 'star-outline', label: 'My Featured Ads', route: 'FeaturedAds' },
        { icon: 'play-circle-outline', label: 'Subscription', route: 'Subscription' },
        { icon: 'wallet-outline', label: 'Transaction History', route: 'TransactionHistory' },
        { icon: 'chatbubble-outline', label: 'My Reviews', route: 'MyReviews' },
        { icon: 'globe-outline', label: 'Language', route: 'LanguageSettings' },
        { icon: 'moon-outline', label: 'Dark Theme', route: null, toggle: true },
        { icon: 'notifications-outline', label: 'Notifications', route: 'NotificationSettings' },
        { icon: 'newspaper-outline', label: 'Blogs', route: 'Blogs' },
         { icon: 'newspaper-outline', label: 'My Ads', route: 'MyAds' },
    ];

    // Insert seller/admin specific items
    if (user?.role === 'seller') {
        menuItems.splice(3, 0, { icon: 'bag-handle-outline', label: 'Seller Dashboard', route: 'SellerDashboard' });
        menuItems.splice(4, 0, { icon: 'pricetags-outline', label: 'Offers', route: 'Offers' });
        menuItems.splice(5, 0, { icon: 'cart-outline', label: 'Orders', route: 'Orders' });
    }

    if (user?.role === 'admin') {
        menuItems.unshift({ icon: 'people-outline', label: 'Manage Sellers', route: 'AdminSellers' });
    }

    const [verified, setVerified] = useState(false);

    useEffect(() => {
        async function load() {
            if (user?.role === 'seller') {
                const sellers = await mockDb.getAllSellers();
                const me = sellers.find(s => s.id === user.id);
                setVerified(!!me?.verified);
            }
        }
        const unsub = navigation.addListener('focus', load);
        load();
        return unsub;
    }, []);

    const handleMenuPress = (item) => {
        if (item.route) {
            navigation.navigate(item.route);
        }
    };

    const handleLogout = () => {
        Alert.alert('Logout', 'Are you sure you want to logout?', [
            { text: 'Cancel' },
            { text: 'Logout', style: 'destructive', onPress: async () => { await logout(); navigation.replace('Login'); } }
        ]);
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>My Profile</Text>
                    <TouchableOpacity onPress={handleLogout}>
                        <Ionicons name="power" size={24} color="#333" />
                    </TouchableOpacity>
                </View>

                {/* User Card */}
                <Pressable style={styles.userCard} onPress={()=>navigation.navigate("EditProfileScreen")}>
                    <Image
                        source={{ uri: user?.avatar || 'https://picsum.photos/seed/wrteam/100/100' }}
                        style={styles.userAvatar}
                    />
                    <View style={styles.userInfo}>
                        <View style={styles.userNameRow}>
                            <Text style={styles.userName}>{user?.name || user?.email || 'Guest'}</Text>
                            <View style={styles.verifiedBadge}>
                                <Text style={styles.verifiedText}>VERIFIED</Text>
                            </View>
                        </View>
                        <Text style={styles.userEmail}>{user?.email || ''}</Text>
                    </View>
                </Pressable>

                {/* KYC CTA for sellers */}
                {user?.role === 'seller' && !verified && (
                    <View style={styles.kycBanner}>
                        <Text style={{ flex: 1 }}>Complete KYC to get verified and increase trust.</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('KYCUpload')}>
                            <Text style={{ color: '#fff', fontWeight: '700' }}>Verify</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {/* Menu Items */}
                {menuItems.map((item, idx) => (
                    <TouchableOpacity
                        key={idx}
                        style={styles.menuItem}
                        onPress={() => handleMenuPress(item)}
                        disabled={item.toggle}
                    >
                        <View style={styles.menuLeft}>
                            <View style={styles.menuIconBg}>
                                <Ionicons name={item.icon} size={20} color={COLORS.mediumGreen} />
                            </View>
                            <Text style={styles.menuLabel}>{item.label}</Text>
                        </View>
                        {item.toggle ? (
                            <Switch
                                value={darkMode}
                                onValueChange={setDarkMode}
                                trackColor={{ false: '#ddd', true: COLORS.mediumGreen }}
                                thumbColor={darkMode ? COLORS.mediumGreen : '#f4f3f4'}
                            />
                        ) : (
                            <Ionicons name="chevron-forward" size={20} color="#999" />
                        )}
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#333',
    },
    userCard: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 16,
        backgroundColor: '#f5f5f5',
        marginHorizontal: 16,
        marginVertical: 12,
        borderRadius: 12,
        gap: 12,
    },
    userAvatar: {
        width: 70,
        height: 70,
        borderRadius: 35,
    },
    userInfo: {
        flex: 1,
    },
    userNameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    userName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#333',
    },
    verifiedBadge: {
        backgroundColor: '#ff4444',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 4,
    },
    verifiedText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '700',
    },
    userEmail: {
        fontSize: 12,
        color: '#666',
        marginTop: 4,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#f5f5f5',
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    menuIconBg: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: '#e8f8f9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuLabel: {
        fontSize: 15,
        fontWeight: '600',
        color: '#333',
    },
    kycBanner: { backgroundColor: '#fffae6', padding: 12, marginHorizontal: 16, marginVertical: 12, borderRadius: 8, flexDirection: 'row', alignItems: 'center', gap: 12 }
});
