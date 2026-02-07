import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

const reviews = [
    {
        id: '1',
        reviewer: 'Sophia Martinez',
        rating: 5,
        title: 'Great seller, fast delivery!',
        description: 'Excellent communication and the product arrived on time. Highly recommended!',
        date: '2024-01-15',
        product: 'Sony Bravia 85" TV'
    },
    {
        id: '2',
        reviewer: 'James Chen',
        rating: 4,
        title: 'Good quality, minor packaging issue',
        description: 'The product is great but the packaging could be better. Otherwise satisfied.',
        date: '2024-01-10',
        product: 'iPhone 14 Pro Max'
    },
    {
        id: '3',
        reviewer: 'Priya Patel',
        rating: 5,
        title: 'Perfect purchase!',
        description: 'The camera lens is pristine. Seller was honest about the condition.',
        date: '2024-01-05',
        product: 'Professional Camera Lens'
    },
    {
        id: '4',
        reviewer: 'Ahmed Al-Mansouri',
        rating: 4,
        title: 'Meets expectations',
        description: 'Good quality product. Seller responded quickly to messages.',
        date: '2023-12-28',
        product: 'Gaming Console'
    },
    {
        id: '5',
        reviewer: 'Lisa Wong',
        rating: 5,
        title: 'Absolutely love it!',
        description: 'Better than expected. Great value for money.',
        date: '2023-12-20',
        product: 'Mountain Bike'
    },
];

const StarRating = ({ rating }) => (
    <View style={{ flexDirection: 'row', gap: 2 }}>
        {[1, 2, 3, 4, 5].map((star) => (
            <Ionicons
                key={star}
                name={star <= rating ? 'star' : 'star-outline'}
                size={14}
                color={star <= rating ? '#ff9500' : '#ddd'}
            />
        ))}
    </View>
);

export default function MyReviewsScreen({ navigation }) {
    const [filterRating, setFilterRating] = useState('all');

    const filteredReviews = filterRating === 'all'
        ? reviews
        : reviews.filter(r => r.rating === parseInt(filterRating));

    const avgRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.title}>My Reviews</Text>
                <View style={{ width: 24 }} />
            </View>

            <View style={styles.statsCard}>
                <View style={styles.ratingCircle}>
                    <Text style={styles.ratingText}>{avgRating}</Text>
                    <StarRating rating={Math.round(avgRating)} />
                </View>
                <View style={styles.statsDetails}>
                    <Text style={styles.statsLabel}>{reviews.length} Reviews</Text>
                    <Text style={styles.statsLabel}>{Math.round((reviews.filter(r => r.rating === 5).length / reviews.length) * 100)}% Positive</Text>
                </View>
            </View>

            <View style={styles.filterContainer}>
                {['all', '5', '4', '3'].map(rating => (
                    <TouchableOpacity
                        key={rating}
                        style={[styles.filterBtn, filterRating === rating && styles.filterBtnActive]}
                        onPress={() => setFilterRating(rating)}
                    >
                        <Text style={[styles.filterText, filterRating === rating && styles.filterTextActive]}>
                            {rating === 'all' ? 'All' : rating + '★'}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <FlatList
                data={filteredReviews}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
                renderItem={({ item }) => (
                    <View style={styles.reviewCard}>
                        <View style={styles.reviewHeader}>
                            <View>
                                <Text style={styles.reviewerName}>{item.reviewer}</Text>
                                <StarRating rating={item.rating} />
                            </View>
                            <Text style={styles.reviewDate}>{item.date}</Text>
                        </View>
                        <View style={styles.productBadge}>
                            <Text style={styles.productText}>{item.product}</Text>
                        </View>
                        <Text style={styles.reviewTitle}>{item.title}</Text>
                        <Text style={styles.reviewDescription}>{item.description}</Text>
                    </View>
                )}
                ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
            />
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
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    ratingCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#e8f8f9', justifyContent: 'center', alignItems: 'center' },
    ratingText: { fontSize: 32, fontWeight: '700', color: COLORS.mediumGreen },
    statsDetails: { flex: 1 },
    statsLabel: { fontSize: 13, fontWeight: '600', color: '#333', marginBottom: 4 },
    filterContainer: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff', gap: 8, marginBottom: 8 },
    filterBtn: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#ddd',
        backgroundColor: '#fff',
    },
    filterBtnActive: { backgroundColor: COLORS.mediumGreen, borderColor: COLORS.mediumGreen },
    filterText: { fontSize: 12, fontWeight: '600', color: '#666' },
    filterTextActive: { color: '#fff' },
    reviewCard: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 12,
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
    reviewerName: { fontSize: 13, fontWeight: '700', color: '#333' },
    reviewDate: { fontSize: 11, color: '#999' },
    productBadge: { backgroundColor: '#f0f0f0', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, marginBottom: 8, alignSelf: 'flex-start' },
    productText: { fontSize: 11, fontWeight: '600', color: '#666' },
    reviewTitle: { fontSize: 13, fontWeight: '600', color: '#333', marginBottom: 4 },
    reviewDescription: { fontSize: 12, color: '#666', lineHeight: 18 },
});
