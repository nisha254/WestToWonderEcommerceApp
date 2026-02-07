import React, { useEffect, useState, useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import mockDb from '../utils/mockDb';
import { AuthContext } from '../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OffersScreen({ navigation }) {
    const { user } = useContext(AuthContext);
    const [offers, setOffers] = useState([]);

    useEffect(() => {
        const unsub = navigation.addListener('focus', load);
        load();
        return unsub;
    }, []);

    async function load() {
        const allListings = await mockDb.getListings();
        const myListings = allListings.filter(l => l.sellerId === user.id).map(l => l.id);
        const allOffers = (await mockDb.getOffersForListing()).slice ? await mockDb.getOffersForListing() : [];
        // get offers for seller's listings
        const filtered = (await (async () => {
            const offersAll = await mockDb.getOffersForListing; // defensive
            return [];
        }))();

        // simpler: read all offers and filter using internal read
        const rawOffers = await (async () => {
            const wraps = await mockDb.getOffersForListing; // unavailable
            return [];
        })();

        // fallback: read offers by reading the underlying storage through mockDb helpers (we don't expose a readAllOffers helper), so we hack via trying offers for each listing
        let collected = [];
        const listingsAll = await mockDb.getListings();
        for (const l of listingsAll) {
            const of = await mockDb.getOffersForListing(l.id);
            collected = collected.concat(of.map(o => ({ ...o, listing: l })));
        }

        const my = collected.filter(o => myListings.includes(o.listingId));
        setOffers(my);
    }

    const handleAction = (offerId, action) => {
        Alert.alert('Confirm', `${action} this offer?`, [
            { text: 'Cancel' },
            { text: action, onPress: async () => { await mockDb.updateOffer(offerId, { status: action.toLowerCase() }); load(); } }
        ]);
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            <View style={styles.header}>
                <Text style={styles.title}>Offers</Text>
            </View>

            <FlatList
                data={offers}
                keyExtractor={i => i.id}
                contentContainerStyle={{ padding: 16 }}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.amount}>Offer: ${item.amount}</Text>
                            <Text style={styles.message}>{item.message}</Text>
                            <Text style={styles.meta}>Listing: {item.listing?.title}</Text>
                            <Text style={styles.meta}>From: {item.fromUserId}</Text>
                        </View>
                        <View style={styles.actions}>
                            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: COLORS.mediumGreen }]} onPress={() => handleAction(item.id, 'Accept')}>
                                <Text style={{ color: '#fff' }}>Accept</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#ff4444' }]} onPress={() => handleAction(item.id, 'Reject')}>
                                <Text style={{ color: '#fff' }}>Reject</Text>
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
    card: { backgroundColor: '#fff', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#f0f0f0', flexDirection: 'row', alignItems: 'center' },
    amount: { fontSize: 14, fontWeight: '700', color: '#333' },
    message: { color: '#666', marginTop: 6 },
    meta: { color: '#999', marginTop: 6, fontSize: 12 },
    actions: { marginLeft: 12, justifyContent: 'space-between', alignItems: 'center' },
    actionBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, marginBottom: 8 },
});