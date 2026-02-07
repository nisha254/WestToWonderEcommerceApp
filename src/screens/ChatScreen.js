import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { AuthContext } from '../context/AuthContext';
import mockDb from '../utils/mockDb';
import { SafeAreaView } from 'react-native-safe-area-context';

const chats = [
    { id: '1', name: 'Azmi Assi', product: 'Lamborghini Huracan Evo', avatar: 'https://picsum.photos/seed/user1/100/100', unread: 1, type: 'selling' },
    { id: '2', name: 'yassine asriya', product: 'Bold yellow crew neck t-shirt with mult...', avatar: 'https://picsum.photos/seed/user2/100/100', unread: 1, type: 'buying' },
    { id: '3', name: 'Rohit Subedi', product: 'Senheiser HD 820 - Wired Audiophile...', avatar: 'https://picsum.photos/seed/user3/100/100', unread: 0, type: 'selling' },
    { id: '4', name: 'Joe', product: 'Western Digital WD 5TB', avatar: 'https://picsum.photos/seed/user4/100/100', unread: 0, type: 'buying' },
    { id: '5', name: 'Serdar', product: 'Sony BRAVIA 85 inch 4K UHD HDR Smart ...', avatar: 'https://picsum.photos/seed/user5/100/100', unread: 0, type: 'selling' },
];

export default function ChatScreen({ navigation }) {
    const { user } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState('selling');
    const [offerCount, setOfferCount] = useState(0);

    useEffect(() => {
        const unsub = navigation.addListener('focus', load);
        load();
        return unsub;
    }, []);

    async function load() {
        if (!user) return;
        const msgs = await mockDb.getMessagesForUser(user.id);
        const offers = msgs.filter(m => m.meta && m.meta.type === 'offer');
        setOfferCount(offers.length);
    }

    const filteredChats = chats.filter(chat => chat.type === activeTab);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Chats</Text>
                <TouchableOpacity>
                    <Ionicons name="settings" size={24} color="#333" />
                </TouchableOpacity>
            </View>

            {/* Offer notifications */}
            {offerCount > 0 && (
                <TouchableOpacity style={styles.offerNotification} onPress={() => navigation.navigate('Offers')}>
                    <Ionicons name="pricetags" size={20} color={COLORS.mediumGreen} />
                    <Text style={{ marginLeft: 8, flex: 1 }}>{offerCount} new offer{offerCount > 1 ? 's' : ''}</Text>
                    <Ionicons name="chevron-forward" size={20} color="#999" />
                </TouchableOpacity>
            )}

            {/* Tabs */}
            <View style={styles.tabsContainer}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'selling' && styles.tabActive]}
                    onPress={() => setActiveTab('selling')}
                >
                    <Text style={[styles.tabText, activeTab === 'selling' && styles.tabTextActive]}>Selling</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'buying' && styles.tabActive]}
                    onPress={() => setActiveTab('buying')}
                >
                    <Text style={[styles.tabText, activeTab === 'buying' && styles.tabTextActive]}>Buying</Text>
                </TouchableOpacity>
            </View>

            {/* Chat List */}
            <FlatList
                data={filteredChats}
                keyExtractor={(item) => item.id}
                scrollEnabled={true}
                contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: 80 }}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.chatItem} onPress={() => navigation.navigate('ChatDetail', { chat: item })}>
                        <View style={styles.avatarContainer}>
                            <Image source={{ uri: item.avatar }} style={styles.avatar} />
                            <View style={styles.onlineDot} />
                        </View>

                        <View style={styles.chatInfo}>
                            <Text style={styles.userName}>{item.name}</Text>
                            <Text style={styles.productName} numberOfLines={1}>{item.product}</Text>
                        </View>

                        {item.unread > 0 && (
                            <View style={styles.unreadBadge}>
                                <Text style={styles.unreadText}>{item.unread}</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                )}
            />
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
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: '#333',
    },
    tabsContainer: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        paddingHorizontal: 16,
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: 'transparent',
    },
    tabActive: {
        borderBottomColor: '#333',
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#999',
    },
    tabTextActive: {
        color: '#333',
    },
    chatItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f5f5f5',
    },
    avatarContainer: {
        position: 'relative',
        marginRight: 12,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
    },
    onlineDot: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: COLORS.mediumGreen,
        borderWidth: 2,
        borderColor: '#fff',
    },
    chatInfo: {
        flex: 1,
    },
    userName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#333',
    },
    productName: {
        fontSize: 12,
        color: '#999',
        marginTop: 2,
    },
    unreadBadge: {
        backgroundColor: '#ff4444',
        width: 24,
        height: 24,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 8,
    },
    unreadText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 12,
    },
});
