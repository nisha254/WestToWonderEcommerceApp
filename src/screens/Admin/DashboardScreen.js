import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import Header from '../../components/Header';
import { loadJSON } from '../../utils/storage';
import categoriesData from '../../data/categories';
import productsData from '../../data/products';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AdminDashboard() {
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);

    useEffect(() => {
        (async () => {
            const cats = await loadJSON('categories', null);
            const prods = await loadJSON('products', null);
            setCategories(cats || categoriesData);
            setProducts(prods || productsData);
        })();
    }, []);

    const totalProducts = products.length;
    const totalCategories = categories.length;
    const pendingApprovals = products.filter((p) => (p.status || 'Active') === 'Pending').length;
    const activeListings = products.filter((p) => (p.status || 'Active') === 'Active').length;

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Admin Dashboard" />

            <View style={styles.grid}>
                <View style={styles.statCard}>
                    <Text style={styles.statIcon}>📦</Text>
                    <Text style={styles.statCount}>{totalProducts}</Text>
                    <Text style={styles.statLabel}>Total Products</Text>
                </View>

                <View style={styles.statCard}>
                    <Text style={styles.statIcon}>🗂️</Text>
                    <Text style={styles.statCount}>{totalCategories}</Text>
                    <Text style={styles.statLabel}>Total Categories</Text>
                </View>

                <View style={styles.statCard}>
                    <Text style={styles.statIcon}>⏳</Text>
                    <Text style={styles.statCount}>{pendingApprovals}</Text>
                    <Text style={styles.statLabel}>Pending Approvals</Text>
                </View>

                <View style={styles.statCard}>
                    <Text style={styles.statIcon}>✅</Text>
                    <Text style={styles.statCount}>{activeListings}</Text>
                    <Text style={styles.statLabel}>Active Listings</Text>
                </View>
            </View>

            <Text style={styles.section}>Recent Products</Text>
            <FlatList
                data={products.slice(0, 5)}
                keyExtractor={(i) => i.id}
                renderItem={({ item }) => (
                    <View style={styles.row}>
                        <Text style={{ fontWeight: '700' }}>{item.title}</Text>
                        <Text style={{ color: '#666' }}>${item.price}</Text>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: '#fff' },
    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    statCard: { width: '48%', backgroundColor: '#fafafa', padding: 16, borderRadius: 8, marginBottom: 12, alignItems: 'center' },
    statIcon: { fontSize: 24 },
    statCount: { fontSize: 22, fontWeight: '700', marginTop: 6 },
    statLabel: { color: '#666', marginTop: 4 },
    section: { fontSize: 16, fontWeight: '700', marginTop: 12, marginBottom: 8 },
    row: { padding: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee' }
});
