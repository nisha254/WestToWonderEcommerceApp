import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, LayoutAnimation, Platform, UIManager } from 'react-native';
import Header from '../../components/Header';
import productsData from '../../data/products';
import { loadJSON, saveJSON } from '../../utils/storage';

export default function ManageProductsScreen({ navigation }) {
    if (Platform.OS === 'android') {
        UIManager.setLayoutAnimationEnabledExperimental && UIManager.setLayoutAnimationEnabledExperimental(true);
    }

    const [items, setItems] = useState([]);

    useEffect(() => {
        (async () => {
            const stored = await loadJSON('products', null);
            setItems(stored || productsData);
        })();
    }, []);

    useEffect(() => {
        saveJSON('products', items);
    }, [items]);

    function del(id) {
        Alert.alert('Delete Product', 'Are you sure you want to delete this product?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete', style: 'destructive', onPress: () => {
                    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                    setItems((s) => s.filter((p) => p.id !== id));
                }
            }
        ]);
    }

    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <Header showBack title="Manage Products" onBack={() => navigation.goBack()} />
            <FlatList
                data={items}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ padding: 12 }}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={{ flexDirection: 'row' }}>
                            <View style={styles.thumb} />
                            <View style={{ flex: 1, paddingLeft: 12 }}>
                                <Text style={{ fontWeight: '700' }}>{item.title}</Text>
                                <Text style={{ color: '#666' }}>{item.category} • {item.subcategory}</Text>
                                <Text style={{ color: '#ff6f00', marginTop: 6 }}>${item.price}</Text>
                            </View>
                        </View>

                        <View style={{ flexDirection: 'row', marginTop: 12, justifyContent: 'flex-end' }}>
                            <TouchableOpacity style={[styles.btn, { backgroundColor: '#17a2b8' }]} onPress={() => navigation.navigate('AdminProductDetails', { product: item })}><Text style={{ color: '#fff' }}>View</Text></TouchableOpacity>
                            <TouchableOpacity style={[styles.btn, { backgroundColor: '#007bff' }]} onPress={() => navigation.navigate('AdminAddEditProduct', { product: item })}><Text style={{ color: '#fff' }}>Edit</Text></TouchableOpacity>
                            <TouchableOpacity style={[styles.btn, { backgroundColor: '#dc3545' }]} onPress={() => del(item.id)}><Text style={{ color: '#fff' }}>Delete</Text></TouchableOpacity>
                        </View>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    card: { backgroundColor: '#fafafa', padding: 12, borderRadius: 8, marginBottom: 12 },
    thumb: { width: 80, height: 60, backgroundColor: '#ddd', borderRadius: 6 },
    btn: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 6, marginLeft: 8 },
});
