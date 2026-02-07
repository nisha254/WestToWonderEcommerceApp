import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, LayoutAnimation, Platform, UIManager } from 'react-native';
import productsData from '../../data/products';
import Header from '../../components/Header';
import { loadJSON, saveJSON } from '../../utils/storage';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AdminProductList({ navigation }) {
    if (Platform.OS === 'android') UIManager.setLayoutAnimationEnabledExperimental && UIManager.setLayoutAnimationEnabledExperimental(true);
    const [list, setList] = useState([]);

    useEffect(() => {
        (async () => {
            const stored = await loadJSON('products', null);
            setList(stored || productsData);
        })();
    }, []);

    useEffect(() => {
        saveJSON('products', list);
    }, [list]);

    function handleDelete(id) {
        Alert.alert('Delete Product', 'Are you sure?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete', style: 'destructive', onPress: () => {
                    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                    setList((l) => l.filter((p) => p.id !== id));
                }
            }
        ]);
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            <Header showBack title="Products" onBack={() => navigation.goBack()} />
            <FlatList
                data={list}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.row}>
                        <View>
                            <Text style={{ fontWeight: '700' }}>{item.title}</Text>
                            <Text style={{ color: '#666' }}>${item.price} • {item.location}</Text>
                        </View>
                        <TouchableOpacity style={styles.delBtn} onPress={() => handleDelete(item.id)}>
                            <Text style={{ color: '#fff' }}>Delete</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    title: { fontSize: 20, fontWeight: '700', padding: 12 },
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderBottomColor: '#eee', borderBottomWidth: 1 },
    delBtn: { backgroundColor: '#dc3545', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 6 },
});
