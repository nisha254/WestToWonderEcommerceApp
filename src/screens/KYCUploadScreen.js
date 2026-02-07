import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import mockDb from '../utils/mockDb';
import { AuthContext } from '../context/AuthContext';
import { COLORS } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function KYCUploadScreen({ navigation }) {
    const { user } = useContext(AuthContext);
    const [docs, setDocs] = useState([]);

    const pickDoc = async () => {
        const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7 });
        if (res.canceled) return;
        const uri = res.assets?.[0]?.uri || res.uri;
        setDocs(prev => [...prev, uri]);
    };

    const submit = async () => {
        if (docs.length === 0) return Alert.alert('Please add at least one document');
        await mockDb.submitKYC({ sellerId: user.id, docs });
        Alert.alert('KYC submitted', 'Your documents have been submitted for review.');
        navigation.goBack();
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            <View style={styles.header}><Text style={styles.title}>Verify your account</Text></View>

            <View style={{ padding: 16 }}>
                <Text style={{ marginBottom: 8 }}>Upload government ID or other documents to verify your seller account.</Text>
                <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
                    {docs.map((uri, i) => (
                        <Image key={i} source={{ uri }} style={{ width: 120, height: 80, borderRadius: 8 }} />
                    ))}
                    <TouchableOpacity style={styles.addBox} onPress={pickDoc}>
                        <Text style={{ color: COLORS.mediumGreen, fontWeight: '700' }}>+ Add</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.submitBtn} onPress={submit}>
                    <Text style={{ color: '#fff', fontWeight: '700' }}>Submit for review</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    header: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
    title: { fontSize: 18, fontWeight: '700' },
    addBox: { width: 120, height: 80, borderRadius: 8, borderWidth: 1, borderColor: '#e6e6e6', alignItems: 'center', justifyContent: 'center' },
    submitBtn: { marginTop: 16, backgroundColor: COLORS.mediumGreen, padding: 12, borderRadius: 8, alignItems: 'center' },
});