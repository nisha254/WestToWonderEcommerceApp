import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { COLORS } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EmailAuthScreen({ navigation }) {
    const { signup, login } = useContext(AuthContext);
    const [mode, setMode] = useState('login'); // or 'signup'
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [role, setRole] = useState('buyer');

    const handleSubmit = async () => {
        try {
            if (mode === 'signup') {
                await signup({ email, password, role, name });
            } else {
                await login({ email, password });
            }
            navigation.replace('Location');
        } catch (err) {
            Alert.alert('Error', err.message);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={{ padding: 16 }}>
                <Text style={styles.title}>{mode === 'signup' ? 'Create Account' : 'Sign in'}</Text>
                {mode === 'signup' && (
                    <TextInput placeholder="Full name" style={styles.input} value={name} onChangeText={setName} />
                )}
                <TextInput placeholder="Email" keyboardType="email-address" style={styles.input} value={email} onChangeText={setEmail} />
                <TextInput placeholder="Password" secureTextEntry style={styles.input} value={password} onChangeText={setPassword} />

                {mode === 'signup' && (
                    <View style={styles.roleRow}>
                        <TouchableOpacity style={[styles.roleBtn, role === 'buyer' && styles.roleBtnActive]} onPress={() => setRole('buyer')}>
                            <Text style={[styles.roleText, role === 'buyer' && styles.roleTextActive]}>Buyer</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.roleBtn, role === 'seller' && styles.roleBtnActive]} onPress={() => setRole('seller')}>
                            <Text style={[styles.roleText, role === 'seller' && styles.roleTextActive]}>Seller</Text>
                        </TouchableOpacity>
                    </View>
                )}

                <TouchableOpacity style={styles.submit} onPress={handleSubmit}>
                    <Text style={{ color: '#fff', fontWeight: '700' }}>{mode === 'signup' ? 'Create Account' : 'Sign in'}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={{ marginTop: 12 }} onPress={() => setMode(mode === 'signup' ? 'login' : 'signup')}>
                    <Text style={{ color: COLORS.mediumGreen }}>{mode === 'signup' ? 'Already have an account? Sign in' : "Don't have an account? Create one"}</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    title: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
    input: { borderWidth: 1, borderColor: '#eee', borderRadius: 8, padding: 12, marginBottom: 12 },
    submit: { backgroundColor: COLORS.mediumGreen, padding: 14, borderRadius: 10, alignItems: 'center' },
    roleRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
    roleBtn: { flex: 1, borderRadius: 8, borderWidth: 1, borderColor: '#eee', padding: 12, alignItems: 'center' },
    roleBtnActive: { backgroundColor: '#e8f8f9', borderColor: COLORS.mediumGreen },
    roleText: { color: '#333', fontWeight: '600' },
    roleTextActive: { color: COLORS.mediumGreen },
});