import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, LayoutAnimation, Platform, UIManager } from 'react-native';
import Header from '../../components/Header';
import ImageCarousel from '../../components/ImageCarousel';
import { loadJSON, saveJSON } from '../../utils/storage';
import { SafeAreaView } from 'react-native-safe-area-context';

if (Platform.OS === 'android') {
    UIManager.setLayoutAnimationEnabledExperimental && UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function AdminProductDetailsScreen({ route, navigation }) {
    const { product } = route.params;

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            <Header showBack title="Product Details" onBack={() => navigation.goBack()} />
            <ScrollView>
                <ImageCarousel images={product.images} />
                <View style={{ padding: 12 }}>
                    <Text style={{ fontWeight: '700', fontSize: 18 }}>{product.title}</Text>
                    <Text style={{ color: '#ff6f00', marginTop: 6 }}>${product.price}</Text>
                    <Text style={{ color: '#666', marginTop: 6 }}>{product.category} • {product.subcategory}</Text>

                    <Text style={{ marginTop: 12, fontWeight: '700' }}>Specifications</Text>
                    {Object.entries(product.specs).map(([k, v]) => (
                        <View key={k} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 }}>
                            <Text style={{ color: '#444' }}>{k}</Text>
                            <Text style={{ fontWeight: '700' }}>{v}</Text>
                        </View>
                    ))}

                    <Text style={{ marginTop: 12, fontWeight: '700' }}>Seller</Text>
                    <Text style={{ color: '#666' }}>{product.seller.name} • {product.seller.phone}</Text>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }}>
                        <TouchableOpacity style={[styles.btn, { backgroundColor: '#28a745' }]} onPress={async () => {
                            try {
                                LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                                const stored = await loadJSON('products', null);
                                const list = stored || [];
                                const updated = list.map((p) => p.id === product.id ? { ...p, status: 'Active' } : p);
                                await saveJSON('products', updated);
                                alert('Approved (saved)');
                                navigation.goBack();
                            } catch (e) { console.warn(e); alert('Could not update'); }
                        }}><Text style={{ color: '#fff' }}>Approve</Text></TouchableOpacity>

                        <TouchableOpacity style={[styles.btn, { backgroundColor: '#dc3545' }]} onPress={async () => {
                            try {
                                LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                                const stored = await loadJSON('products', null);
                                const list = stored || [];
                                const updated = list.map((p) => p.id === product.id ? { ...p, status: 'Rejected' } : p);
                                await saveJSON('products', updated);
                                alert('Rejected (saved)');
                                navigation.goBack();
                            } catch (e) { console.warn(e); alert('Could not update'); }
                        }}><Text style={{ color: '#fff' }}>Reject</Text></TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    btn: { padding: 12, borderRadius: 8, minWidth: 140, alignItems: 'center' },
});
