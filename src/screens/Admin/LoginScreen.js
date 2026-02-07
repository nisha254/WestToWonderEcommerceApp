import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AdminLogin({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Admin Login (UI only)</Text>
            <TextInput placeholder="Email" style={styles.input} />
            <TextInput placeholder="Password" secureTextEntry style={styles.input} />
            <TouchableOpacity style={styles.btn} onPress={() => navigation.replace('AdminDrawer')}>
                <Text style={{ color: '#fff', fontWeight: '700' }}>Login</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: '#fff' },
    title: { fontSize: 20, fontWeight: '700', marginVertical: 12 },
    input: { borderWidth: 1, borderColor: '#eee', padding: 12, borderRadius: 8, marginTop: 8 },
    btn: { backgroundColor: '#ff6f00', padding: 12, borderRadius: 8, marginTop: 16, alignItems: 'center' },
});
