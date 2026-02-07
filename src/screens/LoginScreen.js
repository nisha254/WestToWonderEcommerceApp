import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';
import { COLORS } from '../theme';

export default function LoginScreen({ navigation }) {
    const [phone, setPhone] = useState('+91 ');

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.container}>
                <Text style={styles.title}>Welcome back</Text>
                <Text style={styles.subtitle}>Login with Phone Number</Text>

                <TextInput
                    value={phone}
                    onChangeText={setPhone}
                    style={styles.input}
                    keyboardType="phone-pad"
                />

                <TouchableOpacity style={styles.continue} onPress={() => navigation.replace('Location')}>
                    <Text style={styles.continueText}>Continue</Text>
                </TouchableOpacity>

                <Text style={{ marginTop: 12, color: '#666' }}>Don't have an account? <Text style={{ color: COLORS.mediumGreen }} onPress={() => navigation.navigate('EmailAuth')}>Sign up</Text></Text>

                <Text style={{ marginTop: 24, color: '#666' }}>Or sign in with</Text>

                <TouchableOpacity style={styles.socialBtn}>
                    <Text style={{ fontWeight: '600' }}>Continue with Google</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.socialBtn, { marginTop: 10 }]} onPress={() => navigation.navigate('EmailAuth')}>
                    <Text style={{ fontWeight: '600' }}>Continue with Email</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: '#fff' },
    container: { flex: 1, padding: 24, justifyContent: 'flex-start' },
    title: { fontSize: 28, fontWeight: '700', marginTop: 12 },
    subtitle: { color: '#666', marginTop: 6 },
    input: { marginTop: 18, borderWidth: 1, borderColor: '#e6e6e6', borderRadius: 8, padding: 12, fontSize: 16 },
    continue: { marginTop: 16, backgroundColor: COLORS.mediumGreen, paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
    continueText: { color: '#fff', fontWeight: '700' },
    socialBtn: { marginTop: 12, borderWidth: 1, borderColor: '#e6e6e6', paddingVertical: 12, alignItems: 'center', borderRadius: 8 }
});