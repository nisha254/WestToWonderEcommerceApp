import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

const featuredAds = [
    { id: '1', title: 'Lamborghini Huracan Evo', price: '370000', image: 'https://picsum.photos/seed/car1/300/200', views: 1250, likes: 85 },
    { id: '2', title: 'iPhone 14 Pro Max 256GB', price: '1099', image: 'https://picsum.photos/seed/iphone/300/200', views: 890, likes: 62 },
    { id: '3', title: 'Sony Bravia 85 inch 4K UHD', price: '2500', image: 'https://picsum.photos/seed/tv/300/200', views: 720, likes: 45 },
];

export default function FeaturedAdsScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.title}>My Featured Ads</Text>
                <View style={{ width: 24 }} />
            </View>

            <FlatList
                data={featuredAds}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
                renderItem={({ item }) => (
                    <View style={styles.adCard}>
                        <Image source={{ uri: item.image }} style={styles.adImage} />
                        <View style={styles.adContent}>
                            <Text style={styles.adTitle}>{item.title}</Text>
                            <Text style={styles.adPrice}>${item.price}</Text>
                            <View style={styles.statsRow}>
                                <View style={styles.statItem}>
                                    <Ionicons name="eye-outline" size={14} color="#999" />
                                    <Text style={styles.statText}>{item.views}</Text>
                                </View>
                                <View style={styles.statItem}>
                                    <Ionicons name="heart-outline" size={14} color="#999" />
                                    <Text style={styles.statText}>{item.likes}</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                )}
                ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    title: { fontSize: 18, fontWeight: '700', color: '#333' },
    adCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 8,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    adImage: { width: 100, height: 100, resizeMode: 'cover' },
    adContent: { flex: 1, padding: 12 },
    adTitle: { fontSize: 13, fontWeight: '700', color: '#333' },
    adPrice: { fontSize: 14, fontWeight: '700', color: COLORS.mediumGreen, marginTop: 4 },
    statsRow: { flexDirection: 'row', gap: 12, marginTop: 8 },
    statItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    statText: { fontSize: 11, color: '#999' },
});
