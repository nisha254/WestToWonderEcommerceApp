import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import Header from '../../components/Header';

const users = [
    { id: 'u1', name: 'John Doe', role: 'Seller' },
    { id: 'u2', name: 'Alice Smith', role: 'Buyer' }
];

export default function UsersScreen({ navigation }) {
    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <Header showBack title="Users" onBack={() => navigation.goBack()} />
            <FlatList data={users} keyExtractor={(u) => u.id} contentContainerStyle={{ padding: 12 }} renderItem={({ item }) => (
                <View style={styles.row}>
                    <View>
                        <Text style={{ fontWeight: '700' }}>{item.name}</Text>
                        <Text style={{ color: '#666' }}>{item.role}</Text>
                    </View>
                </View>
            )} />
        </View>
    );
}

const styles = StyleSheet.create({
    row: { padding: 12, borderRadius: 8, backgroundColor: '#fafafa', marginBottom: 10 }
});
