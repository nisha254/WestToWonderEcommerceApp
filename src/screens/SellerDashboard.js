import React, { useEffect, useState, useContext } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, Alert } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { COLORS } from '../theme';
import mockDb from '../utils/mockDb';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SellerDashboard({ navigation }) {
    const { user } = useContext(AuthContext);
    const [listings, setListings] = useState([]);

    const [verified, setVerified] = useState(false);

    useEffect(() => {
        const unsub = navigation.addListener('focus', () => {
            load();
            refreshUser();
        });
        load();
        refreshUser();
        return unsub;
    }, []);

    async function refreshUser() {
        const allSellers = await mockDb.getAllSellers();
        const me = allSellers.find(s => s.id === user.id);
        setVerified(!!me?.verified);
    }

    async function load() {
        const data = await mockDb.getListingsBySeller(user.id);
        setListings(data);
    }

    const handleDelete = (id) => {
        Alert.alert('Delete', 'Are you sure you want to delete this listing?', [
            { text: 'Cancel' },
            { text: 'Delete', style: 'destructive', onPress: async () => { await mockDb.deleteListing(id); load(); } }
        ]);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>Seller Dashboard</Text>
                    <Text style={{ color: verified ? '#28a745' : '#ff9500', fontSize: 12, marginTop: 4 }}>{verified ? 'Verified Seller' : 'KYC Required'}</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 12 }}>
                    {!verified && (
                        <TouchableOpacity onPress={() => navigation.navigate('KYCUpload')}>
                            <View style={[styles.addBtn, { backgroundColor: '#ff9500' }]}><Text style={{ color: '#fff', fontWeight: '700' }}>Verify</Text></View>
                        </TouchableOpacity>
                    )}
                            <TouchableOpacity onPress={() => navigation.navigate('CreateListing')}>
                        <View style={styles.addBtn}><Ionicons name="add" size={20} color="#fff" /></View>
                    </TouchableOpacity>
                </View>
            </View>

            <FlatList
                data={listings}
                keyExtractor={i => i.id}
                contentContainerStyle={{ padding: 16 }}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Image source={{ uri: item.images?.[0] || 'https://picsum.photos/seed/list/300/200' }} style={styles.thumb} />
                        <View style={{ flex: 1, marginLeft: 12 }}>
                            <Text style={styles.name}>{item.title}</Text>
                            <Text style={styles.price}>${item.price}</Text>
                        </View>
                        <View style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
                            <TouchableOpacity onPress={() => navigation.navigate('CreateListing', { listing: item })}>
                                <Ionicons name="pencil" size={20} color={COLORS.mediumGreen} />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => handleDelete(item.id)}>
                                <Ionicons name="trash" size={20} color="#ff4444" />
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
    container: { flex: 1, backgroundColor: '#fff' },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
    title: { fontSize: 18, fontWeight: '700' },
    addBtn: { backgroundColor: COLORS.mediumGreen, padding: 10, borderRadius: 8 },
    card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 8, padding: 12, borderWidth: 1, borderColor: '#f0f0f0' },
    thumb: { width: 90, height: 70, borderRadius: 8 },
    name: { fontSize: 13, fontWeight: '700' },
    price: { marginTop: 6, color: COLORS.mediumGreen, fontWeight: '700' },
});