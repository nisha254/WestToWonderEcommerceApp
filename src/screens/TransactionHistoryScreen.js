import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

const transactions = [
    { id: '1', type: 'sale', title: 'Sold: Sony Bravia TV', amount: '2500', date: '2024-01-15', status: 'completed' },
    { id: '2', type: 'purchase', title: 'Bought: iPhone 14 Pro', amount: '-1099', date: '2024-01-12', status: 'completed' },
    { id: '3', type: 'refund', title: 'Refund: Headphones Return', amount: '100', date: '2024-01-10', status: 'completed' },
    { id: '4', type: 'sale', title: 'Sold: Mountain Bike', amount: '450', date: '2024-01-08', status: 'completed' },
    { id: '5', type: 'purchase', title: 'Bought: Camera Lens', amount: '-299', date: '2024-01-05', status: 'completed' },
    { id: '6', type: 'fee', title: 'Platform Fee', amount: '-25', date: '2024-01-01', status: 'completed' },
    { id: '7', type: 'sale', title: 'Sold: Gaming Console', amount: '350', date: '2023-12-28', status: 'completed' },
    { id: '8', type: 'purchase', title: 'Bought: Laptop Stand', amount: '-45', date: '2023-12-25', status: 'completed' },
];

const getTransactionIcon = (type) => {
    switch (type) {
        case 'sale':
            return 'arrow-up-circle';
        case 'purchase':
            return 'arrow-down-circle';
        case 'refund':
            return 'refresh-circle';
        case 'fee':
            return 'wallet';
        default:
            return 'swap-horizontal';
    }
};

const getTransactionColor = (type) => {
    switch (type) {
        case 'sale':
            return '#28a745';
        case 'purchase':
            return '#ff4444';
        case 'refund':
            return COLORS.mediumGreen;
        case 'fee':
            return '#ff9500';
        default:
            return '#333';
    }
};

export default function TransactionHistoryScreen({ navigation }) {
    const [filterType, setFilterType] = useState('all');

    const filteredTransactions = filterType === 'all' ? transactions : transactions.filter(t => t.type === filterType);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.title}>Transaction History</Text>
                <View style={{ width: 24 }} />
            </View>

            <View style={styles.filterContainer}>
                {['all', 'sale', 'purchase', 'refund'].map(type => (
                    <TouchableOpacity
                        key={type}
                        style={[styles.filterBtn, filterType === type && styles.filterBtnActive]}
                        onPress={() => setFilterType(type)}
                    >
                        <Text style={[styles.filterText, filterType === type && styles.filterTextActive]}>
                            {type.charAt(0).toUpperCase() + type.slice(1)}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <FlatList
                data={filteredTransactions}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
                renderItem={({ item }) => (
                    <View style={styles.transactionCard}>
                        <View style={[styles.iconContainer, { backgroundColor: getTransactionColor(item.type) + '20' }]}>
                            <Ionicons name={getTransactionIcon(item.type)} size={24} color={getTransactionColor(item.type)} />
                        </View>
                        <View style={styles.transactionContent}>
                            <Text style={styles.transactionTitle}>{item.title}</Text>
                            <Text style={styles.transactionDate}>{item.date}</Text>
                        </View>
                        <View style={styles.amountContainer}>
                            <Text style={[styles.amount, { color: item.amount.startsWith('-') ? '#ff4444' : '#28a745' }]}>
                                {item.amount.startsWith('-') ? item.amount : '+' + item.amount}
                            </Text>
                            <View style={styles.statusBadge}>
                                <Text style={styles.statusText}>{item.status}</Text>
                            </View>
                        </View>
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
    filterContainer: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff', gap: 8 },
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
    transactionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 12,
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    iconContainer: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
    transactionContent: { flex: 1 },
    transactionTitle: { fontSize: 13, fontWeight: '600', color: '#333' },
    transactionDate: { fontSize: 11, color: '#999', marginTop: 4 },
    amountContainer: { alignItems: 'flex-end' },
    amount: { fontSize: 14, fontWeight: '700' },
    statusBadge: { backgroundColor: '#e8f8f9', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, marginTop: 4 },
    statusText: { fontSize: 10, fontWeight: '600', color: COLORS.mediumGreen },
});
