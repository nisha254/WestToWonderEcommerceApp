import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

const advertisements = [
    { id: '1', title: 'Lamborghini huracan evo', price: '370000', image: 'https://picsum.photos/seed/car1/300/200', views: 225, likes: 6, status: 'Approved', isFeatured: true },
    { id: '2', title: 'Bold yellow crew neck t-shirt with multi-colors', price: '49', image: 'https://picsum.photos/seed/tshirt1/300/200', views: 153, likes: 4, status: 'Approved', isFeatured: true },
    { id: '3', title: 'Elegant floral sunset dress', price: '99', image: 'https://picsum.photos/seed/dress/300/200', views: 70, likes: 3, status: 'Approved', isFeatured: true },
    { id: '4', title: 'Brand new adidas court lo lace up sneakers', price: '199', image: 'https://picsum.photos/seed/shoes/300/200', views: 13, likes: 1, status: 'Approved', isFeatured: false },
    { id: '5', title: 'Nike air force white black lace up', price: '99', image: 'https://picsum.photos/seed/shoes2/300/200', views: 45, likes: 2, status: 'Approved', isFeatured: false },
];

export default function MyAdvertisementScreen({ navigation }) {
    const [activeFilter, setActiveFilter] = useState('all');

    const filteredAds = activeFilter === 'all' ? advertisements : advertisements.filter(ad => ad.isFeatured === (activeFilter === 'featured'));

    const renderAdCard = ({ item }) => (
        <TouchableOpacity style={styles.adCard} onPress={() => navigation.navigate('ProductDetails', { product: item })}>
            <View style={styles.adImageContainer}>
                <Image source={{ uri: item.image }} style={styles.adImage} />
                {item.isFeatured && (
                    <View style={styles.featuredBadge}>
                        <Text style={styles.featuredText}>Featured</Text>
                    </View>
                )}
            </View>

            <View style={styles.adContent}>
                <View style={styles.adTitleRow}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.adPrice}>${item.price}</Text>
                        <Text style={styles.adTitle} numberOfLines={2}>{item.title}</Text>
                    </View>
                    <View style={styles.statusBadge}>
                        <Text style={styles.statusText}>{item.status}</Text>
                    </View>
                </View>

                <View style={styles.statsRow}>
                    <View style={styles.statItem}>
                        <Ionicons name="eye-outline" size={16} color="#999" />
                        <Text style={styles.statText}>Views:{item.views}</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Ionicons name="heart-outline" size={16} color="#999" />
                        <Text style={styles.statText}>Like:{item.likes}</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>My Advertisement</Text>
            </View>

            {/* Filter Tabs */}
            <View style={styles.filterContainer}>
                {[
                    { label: 'All ads', key: 'all' },
                    { label: 'Featured', key: 'featured' },
                    { label: 'Live', key: 'live' },
                ].map((filter) => (
                    <TouchableOpacity
                        key={filter.key}
                        style={[styles.filterBtn, activeFilter === filter.key && styles.filterBtnActive]}
                        onPress={() => setActiveFilter(filter.key)}
                    >
                        <Text style={[styles.filterText, activeFilter === filter.key && styles.filterTextActive]}>
                            {filter.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Ads List */}
            <FlatList
                data={filteredAds}
                keyExtractor={(item) => item.id}
                scrollEnabled={true}
                contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 80 }}
                renderItem={renderAdCard}
                ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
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
    filterContainer: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 10,
    },
    filterBtn: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#d0d0d0',
        backgroundColor: '#fff',
    },
    filterBtnActive: {
        backgroundColor: COLORS.mediumGreen,
        borderColor: COLORS.mediumGreen,
    },
    filterText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#333',
    },
    filterTextActive: {
        color: '#fff',
    },
    adCard: {
        backgroundColor: '#fff',
        borderRadius: 8,
        overflow: 'hidden',
        elevation: 1,
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    adImageContainer: {
        position: 'relative',
        width: '100%',
        height: 140,
    },
    adImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    featuredBadge: {
        position: 'absolute',
        top: 8,
        left: 8,
        backgroundColor: COLORS.mediumGreen,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 4,
    },
    featuredText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '700',
    },
    adContent: {
        padding: 12,
    },
    adTitleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    adPrice: {
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.mediumGreen,
    },
    adTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: '#333',
        marginTop: 4,
        lineHeight: 18,
    },
    statusBadge: {
        backgroundColor: '#d4edda',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
        marginLeft: 8,
    },
    statusText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#28a745',
    },
    statsRow: {
        flexDirection: 'row',
        marginTop: 10,
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    statItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 16,
        gap: 4,
    },
    statText: {
        fontSize: 12,
        color: '#666',
    },
});
