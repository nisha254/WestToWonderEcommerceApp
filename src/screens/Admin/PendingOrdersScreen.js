import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import Header from '../../components/Header';

const dummy = [
    { id: 'o1', product: 'Convection Oven 20L', buyer: 'Alice', status: 'Pending' },
    { id: 'o2', product: 'Double Door Fridge', buyer: 'Bob', status: 'Pending' }
];

export default function PendingOrdersScreen({ navigation }) {
    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <Header showBack title="Pending Orders" onBack={() => navigation.goBack()} />
            <FlatList data={dummy} keyExtractor={(i) => i.id} contentContainerStyle={{ padding: 12 }} renderItem={({ item }) => (
                <View style={styles.row}>
                    <View>
                        <Text style={{ fontWeight: '700' }}>{item.product}</Text>
                        <Text style={{ color: '#666' }}>{item.buyer}</Text>
                    </View>
                    <Text style={{ color: '#ff6f00' }}>{item.status}</Text>
                </View>
            )} />
        </View>
    );
}

const styles = StyleSheet.create({
    row: { padding: 12, borderRadius: 8, backgroundColor: '#fafafa', marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }
});
