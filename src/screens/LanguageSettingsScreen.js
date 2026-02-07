import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

const languages = [
    { id: '1', name: 'English', code: 'en', flag: '🇬🇧' },
    { id: '2', name: 'Spanish', code: 'es', flag: '🇪🇸' },
    { id: '3', name: 'French', code: 'fr', flag: '🇫🇷' },
    { id: '4', name: 'German', code: 'de', flag: '🇩🇪' },
    { id: '5', name: 'Hindi', code: 'hi', flag: '🇮🇳' },
    { id: '6', name: 'Arabic', code: 'ar', flag: '🇸🇦' },
    { id: '7', name: 'Portuguese', code: 'pt', flag: '🇵🇹' },
    { id: '8', name: 'Chinese', code: 'zh', flag: '🇨🇳' },
    { id: '9', name: 'Japanese', code: 'ja', flag: '🇯🇵' },
    { id: '10', name: 'Russian', code: 'ru', flag: '🇷🇺' },
];

export default function LanguageSettingsScreen({ navigation }) {
    const [selectedLanguage, setSelectedLanguage] = useState('1');
    const [showConfirm, setShowConfirm] = useState(false);

    const handleLanguageChange = (languageId) => {
        setSelectedLanguage(languageId);
        setShowConfirm(true);
    };

    const selectedLang = languages.find(l => l.id === selectedLanguage);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.title}>Language Settings</Text>
                <View style={{ width: 24 }} />
            </View>

            <View style={styles.currentLangCard}>
                <Text style={styles.currentLangLabel}>Current Language</Text>
                <View style={styles.currentLangDisplay}>
                    <Text style={styles.flagText}>{selectedLang?.flag}</Text>
                    <View>
                        <Text style={styles.langName}>{selectedLang?.name}</Text>
                        <Text style={styles.langCode}>{selectedLang?.code.toUpperCase()}</Text>
                    </View>
                </View>
            </View>

            <View style={styles.languageListHeader}>
                <Text style={styles.listTitle}>Available Languages</Text>
            </View>

            <FlatList
                data={languages}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 8 }}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={[styles.languageItem, selectedLanguage === item.id && styles.languageItemActive]}
                        onPress={() => handleLanguageChange(item.id)}
                    >
                        <View style={styles.langInfo}>
                            <Text style={styles.langFlag}>{item.flag}</Text>
                            <View>
                                <Text style={styles.langItemName}>{item.name}</Text>
                                <Text style={styles.langItemCode}>{item.code}</Text>
                            </View>
                        </View>
                        {selectedLanguage === item.id && (
                            <Ionicons name="checkmark-circle" size={20} color={COLORS.mediumGreen} />
                        )}
                    </TouchableOpacity>
                )}
                ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
            />

            {showConfirm && (
                <View style={styles.confirmOverlay}>
                    <View style={styles.confirmCard}>
                        <View style={styles.confirmIcon}>
                            <Ionicons name="checkmark-circle" size={48} color={COLORS.mediumGreen} />
                        </View>
                        <Text style={styles.confirmTitle}>Language Updated</Text>
                        <Text style={styles.confirmText}>
                            Your app language has been changed to <Text style={{ fontWeight: '700' }}>{selectedLang?.name}</Text>
                        </Text>
                        <TouchableOpacity
                            style={styles.confirmButton}
                            onPress={() => setShowConfirm(false)}
                        >
                            <Text style={styles.confirmButtonText}>Continue</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        backgroundColor: '#fff',
    },
    title: { fontSize: 18, fontWeight: '700', color: '#333' },
    currentLangCard: {
        backgroundColor: '#fff',
        marginHorizontal: 16,
        marginVertical: 12,
        borderRadius: 8,
        padding: 16,
        borderWidth: 2,
        borderColor: COLORS.mediumGreen,
    },
    currentLangLabel: { fontSize: 12, fontWeight: '600', color: '#999', marginBottom: 8 },
    currentLangDisplay: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    flagText: { fontSize: 32 },
    langName: { fontSize: 16, fontWeight: '700', color: '#333' },
    langCode: { fontSize: 12, color: '#999', marginTop: 2 },
    languageListHeader: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 },
    listTitle: { fontSize: 14, fontWeight: '700', color: '#333' },
    languageItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 12,
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    languageItemActive: { borderColor: COLORS.mediumGreen, backgroundColor: '#f0fafa' },
    langInfo: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
    langFlag: { fontSize: 24 },
    langItemName: { fontSize: 13, fontWeight: '600', color: '#333' },
    langItemCode: { fontSize: 11, color: '#999', marginTop: 2 },
    confirmOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    confirmCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 24,
        width: '80%',
        alignItems: 'center',
    },
    confirmIcon: { marginBottom: 16 },
    confirmTitle: { fontSize: 18, fontWeight: '700', color: '#333', marginBottom: 8, textAlign: 'center' },
    confirmText: { fontSize: 13, color: '#666', marginBottom: 20, textAlign: 'center', lineHeight: 20 },
    confirmButton: { backgroundColor: COLORS.mediumGreen, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8, width: '100%', alignItems: 'center' },
    confirmButtonText: { fontSize: 14, fontWeight: '600', color: '#fff' },
});
