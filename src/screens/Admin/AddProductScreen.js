import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AdminAddProduct() {
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [location, setLocation] = useState('');

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            <ScrollView contentContainerStyle={styles.container}>
                <Text style={styles.title}>Add Product (UI only)</Text>
                <TextInput placeholder="Title" value={title} onChangeText={setTitle} style={styles.input} />
                <TextInput placeholder="Price" value={price} onChangeText={setPrice} style={styles.input} keyboardType="numeric" />
                <TextInput placeholder="Location" value={location} onChangeText={setLocation} style={styles.input} />
                <TextInput placeholder="Short description" style={styles.input} multiline numberOfLines={3} />
                <TouchableOpacity style={styles.btn} onPress={() => alert('This is a UI-only form (no backend)')}>
                    <Text style={{ color: '#fff', fontWeight: '700' }}>Save</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { padding: 16 },
    title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
    input: { borderWidth: 1, borderColor: '#eee', padding: 12, borderRadius: 8, marginTop: 8 },
    btn: { backgroundColor: '#007bff', padding: 12, borderRadius: 8, marginTop: 16, alignItems: 'center' },
});
