import React, { useEffect, useState, useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, TextInput } from 'react-native';
import mockDb from '../utils/mockDb';
import { AuthContext } from '../context/AuthContext';
import { COLORS } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OrdersScreen({ navigation }) {
    const { user } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [filterStatus, setFilterStatus] = useState('all');
    const [dateFilter, setDateFilter] = useState('all'); // 'all' | '7' | '30'
    const [minAmount, setMinAmount] = useState('');
    const [maxAmount, setMaxAmount] = useState('');

    useEffect(() => {
        const unsub = navigation.addListener('focus', load);
        load();
        return unsub;
    }, []);

    async function load() {
        const data = await mockDb.getOrdersForUser(user.id);
        setOrders(data);
    }

    const updateStatus = (orderId, status) => {
        Alert.alert('Update', `Mark order as ${status}?`, [
            { text: 'Cancel' },
            { text: 'Yes', onPress: async () => { await mockDb.updateOrder(orderId, { status }); load(); } }
        ]);
    };

    const applyFilters = (list) => {
        return list.filter(o => {
            if (filterStatus !== 'all' && o.status !== filterStatus) return false;
            if (minAmount && Number(o.amount) < Number(minAmount)) return false;
            if (maxAmount && Number(o.amount) > Number(maxAmount)) return false;
            if (dateFilter === '7') {
                const d = new Date(o.createdAt);
                if ((Date.now() - d.getTime()) > 7 * 24 * 3600 * 1000) return false;
            }
            if (dateFilter === '30') {
                const d = new Date(o.createdAt);
                if ((Date.now() - d.getTime()) > 30 * 24 * 3600 * 1000) return false;
            }
            return true;
        });
    };

    const filtered = applyFilters(orders);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            <View style={styles.header}><Text style={styles.title}>Orders</Text></View>

            <View style={{ padding: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#f0f0f0' }}>
                <View style={{ flexDirection: 'row', gap: 8, marginBottom: 8 }}>
                    {['all', 'pending', 'accepted', 'shipped', 'delivered'].map(s => (
                        <TouchableOpacity key={s} onPress={() => setFilterStatus(s)} style={[styles.filterBtn, filterStatus === s && styles.filterBtnActive]}>
                            <Text style={[styles.filterText, filterStatus === s && styles.filterTextActive]}>{s.toUpperCase()}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                    <TouchableOpacity onPress={() => setDateFilter('all')} style={[styles.filterSmall, dateFilter === 'all' && styles.filterSmallActive]}><Text>All</Text></TouchableOpacity>
                    <TouchableOpacity onPress={() => setDateFilter('7')} style={[styles.filterSmall, dateFilter === '7' && styles.filterSmallActive]}><Text>7d</Text></TouchableOpacity>
                    <TouchableOpacity onPress={() => setDateFilter('30')} style={[styles.filterSmall, dateFilter === '30' && styles.filterSmallActive]}><Text>30d</Text></TouchableOpacity>
                    <View style={{ flex: 1 }} />
                    <Text style={{ color: '#999', fontSize: 12 }}>Amount</Text>
                    <TextInput keyboardType="numeric" value={minAmount} onChangeText={setMinAmount} placeholder="Min" style={styles.amountInput} />
                    <TextInput keyboardType="numeric" value={maxAmount} onChangeText={setMaxAmount} placeholder="Max" style={styles.amountInput} />
                </View>
            </View>

            <FlatList
                data={filtered}
                keyExtractor={i => i.id}
                contentContainerStyle={{ padding: 16 }}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.name}>Order #{item.id.slice(0, 6)}</Text>
                            <Text style={styles.meta}>Amount: ${item.amount}</Text>
                            <Text style={styles.meta}>Status: {item.status}</Text>
                        </View>
                        <View style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
                            {user.role === 'seller' && item.status === 'pending' && (
                                <TouchableOpacity style={styles.action} onPress={() => updateStatus(item.id, 'accepted')}>
                                    <Text style={{ color: '#fff' }}>Accept</Text>
                                </TouchableOpacity>
                            )}
                            {user.role === 'seller' && item.status === 'accepted' && (
                                <TouchableOpacity style={[styles.action, { backgroundColor: COLORS.mediumGreen }]} onPress={() => updateStatus(item.id, 'shipped')}>
                                    <Text style={{ color: '#fff' }}>Mark shipped</Text>
                                </TouchableOpacity>
                            )}
                            {user.role === 'buyer' && item.status === 'shipped' && (
                                <TouchableOpacity style={[styles.action, { backgroundColor: COLORS.mediumGreen }]} onPress={() => updateStatus(item.id, 'delivered')}>
                                    <Text style={{ color: '#fff' }}>Mark delivered</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                )}
                ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    header: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
    title: { fontSize: 18, fontWeight: '700' },
    card: { backgroundColor: '#fff', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#f0f0f0', flexDirection: 'row', alignItems: 'center' },
    name: { fontWeight: '700' },
    meta: { color: '#666', marginTop: 6 },
    action: { backgroundColor: '#28a745', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
    filterBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#eee', backgroundColor: '#fff' },
    filterBtnActive: { backgroundColor: COLORS.mediumGreen, borderColor: COLORS.mediumGreen },
    filterText: { fontSize: 12, color: '#666', fontWeight: '700' },
    filterTextActive: { color: '#fff' },
    filterSmall: { paddingHorizontal: 8, paddingVertical: 6, borderRadius: 6, borderWidth: 1, borderColor: '#eee' },
    filterSmallActive: { backgroundColor: COLORS.mediumGreen, borderColor: COLORS.mediumGreen, color: '#fff' },
    amountInput: { width: 70, marginLeft: 8, borderWidth: 1, borderColor: '#eee', padding: 8, borderRadius: 6, textAlign: 'center' },
});
