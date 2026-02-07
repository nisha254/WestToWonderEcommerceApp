import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import mockDb from '../utils/mockDb';
import { COLORS } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AdminSellersScreen({ navigation }) {
    const [sellers, setSellers] = useState([]);

    useEffect(() => {
        const unsub = navigation.addListener('focus', load);
        load();
        return unsub;
    }, []);

    async function load() {
        const s = await mockDb.getAllSellers();
        setSellers(s);
    }

    const viewKYC = async (sellerId) => {
        const kyc = await mockDb.getKYCForSeller(sellerId);
        const pending = kyc.find(k => k.status === 'pending');
        if (!pending) return Alert.alert('No KYC', 'No pending KYC found for this seller.');
        Alert.alert('KYC Documents', `Documents: ${pending.docs.length} files`, [
            { text: 'Cancel' },
            { text: 'Approve', onPress: async () => { await mockDb.approveKYC(pending.id); load(); } }
        ]);
    };

    const handleSuspend = (id) => {
        Alert.alert('Suspend', 'Suspend this seller?', [
            { text: 'Cancel' },
            { text: 'Suspend', style: 'destructive', onPress: async () => { await mockDb.suspendSeller(id); load(); } }
        ]);
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            <View style={styles.header}><Text style={styles.title}>Manage Sellers</Text></View>

            <FlatList
                data={sellers}
                keyExtractor={i => i.id}
                contentContainerStyle={{ padding: 16 }}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View>
                            <Text style={styles.name}>{item.name || item.email} {item.verified && (<Text style={{ color: '#28a745' }}> • Verified</Text>)}</Text>
                            <Text style={styles.meta}>{item.email}</Text>
                        </View>
                        <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                            <TouchableOpacity onPress={() => viewKYC(item.id)}>
                                <Text style={{ color: COLORS.mediumGreen }}>View KYC</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => handleSuspend(item.id)}>
                                <Text style={{ color: '#ff4444' }}>{item.suspended ? 'Suspended' : 'Suspend'}</Text>
                            </TouchableOpacity>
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
    card: { backgroundColor: '#fff', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#f0f0f0', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    name: { fontWeight: '700' },
    meta: { color: '#666', marginTop: 4, fontSize: 12 },
});