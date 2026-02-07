import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

const subscriptionPlans = [
    {
        id: '1',
        name: 'Free',
        price: '$0',
        duration: 'Forever',
        description: '5 listings/month, 1GB storage, Basic support',
        features: ['5 listings/month', '1GB storage', 'Basic support', 'Limited analytics'],
        status: 'current'
    },
    {
        id: '2',
        name: 'Premium',
        price: '$9.99',
        duration: '/month',
        description: '50 listings/month, 10GB storage, Priority support',
        features: ['50 listings/month', '10GB storage', 'Priority support', 'Advanced analytics', 'Featured listings'],
        status: 'available'
    },
    {
        id: '3',
        name: 'Business',
        price: '$29.99',
        duration: '/month',
        description: 'Unlimited listings, 100GB storage, Dedicated support',
        features: ['Unlimited listings', '100GB storage', 'Dedicated support', 'Full analytics', 'API access'],
        status: 'available'
    },
];

export default function SubscriptionScreen({ navigation }) {
    const [selectedPlan, setSelectedPlan] = useState('1');

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.title}>Subscription</Text>
                <View style={{ width: 24 }} />
            </View>

            <FlatList
                data={subscriptionPlans}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 16 }}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={[styles.planCard, selectedPlan === item.id && styles.planCardActive]}
                        onPress={() => setSelectedPlan(item.id)}
                    >
                        <View style={styles.planHeader}>
                            <View>
                                <Text style={styles.planName}>{item.name}</Text>
                                {item.status === 'current' && (
                                    <View style={styles.currentBadge}>
                                        <Text style={styles.badgeText}>Current Plan</Text>
                                    </View>
                                )}
                            </View>
                            {selectedPlan === item.id && (
                                <Ionicons name="checkmark-circle" size={24} color={COLORS.mediumGreen} />
                            )}
                        </View>

                        <View style={styles.priceRow}>
                            <Text style={styles.price}>{item.price}</Text>
                            <Text style={styles.duration}>{item.duration}</Text>
                        </View>

                        <Text style={styles.description}>{item.description}</Text>

                        <View style={styles.featuresList}>
                            {item.features.map((feature, idx) => (
                                <View key={idx} style={styles.featureItem}>
                                    <Ionicons name="checkmark" size={16} color={COLORS.mediumGreen} />
                                    <Text style={styles.featureText}>{feature}</Text>
                                </View>
                            ))}
                        </View>

                        <TouchableOpacity style={styles.selectButton}>
                            <Text style={styles.selectButtonText}>
                                {item.status === 'current' ? 'Current Plan' : 'Select Plan'}
                            </Text>
                        </TouchableOpacity>
                    </TouchableOpacity>
                )}
                ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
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
    planCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        borderWidth: 2,
        borderColor: '#f0f0f0',
    },
    planCardActive: { borderColor: COLORS.mediumGreen, backgroundColor: '#f0fafa' },
    planHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
    planName: { fontSize: 16, fontWeight: '700', color: '#333' },
    currentBadge: { backgroundColor: COLORS.mediumGreen, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, marginTop: 4 },
    badgeText: { fontSize: 11, fontWeight: '600', color: '#fff' },
    priceRow: { flexDirection: 'row', alignItems: 'baseline', marginBottom: 8 },
    price: { fontSize: 24, fontWeight: '700', color: COLORS.mediumGreen },
    duration: { fontSize: 13, color: '#999', marginLeft: 4 },
    description: { fontSize: 12, color: '#666', marginBottom: 12, lineHeight: 18 },
    featuresList: { marginBottom: 16 },
    featureItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
    featureText: { fontSize: 12, color: '#333', marginLeft: 8 },
    selectButton: {
        backgroundColor: COLORS.mediumGreen,
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    selectButtonText: { fontSize: 14, fontWeight: '600', color: '#fff' },
});
