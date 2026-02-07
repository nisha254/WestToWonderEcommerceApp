import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Picker, LayoutAnimation, Platform, UIManager } from 'react-native';
import Header from '../../components/Header';
import categoriesData from '../../data/categories';
import { loadJSON, saveJSON } from '../../utils/storage';
import productsData from '../../data/products';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AdminAddEditProductScreen({ route, navigation }) {
    const edit = route?.params?.product;
    const [title, setTitle] = useState(edit?.title || '');
    const [price, setPrice] = useState(edit?.price || '');
    const [location, setLocation] = useState(edit?.location || '');
    const [category, setCategory] = useState(edit?.category || categoriesData[0]?.id);
    const [subcategory, setSubcategory] = useState(edit?.subcategory || categoriesData[0]?.subcategories[0]);
    const [condition, setCondition] = useState(edit?.condition || 'Used');
    const [description, setDescription] = useState(edit?.description || '');

    useEffect(() => {
        // update subcategory when category changes
        const cat = categoriesData.find((c) => c.id === category);
        if (cat && (!cat.subcategories.includes(subcategory))) setSubcategory(cat.subcategories[0] || '');
    }, [category]);

    async function handleSubmit() {
        try {
            if (Platform.OS === 'android') UIManager.setLayoutAnimationEnabledExperimental && UIManager.setLayoutAnimationEnabledExperimental(true);
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

            const stored = await loadJSON('products', null);
            const list = stored || productsData;

            if (edit) {
                const updated = list.map((p) => p.id === edit.id ? { ...p, title, price, location, category, subcategory, condition, description } : p);
                await saveJSON('products', updated);
            } else {
                const id = 'p' + Date.now();
                const newItem = {
                    id,
                    title,
                    price,
                    location,
                    category,
                    subcategory,
                    condition,
                    description,
                    images: ['https://picsum.photos/seed/' + id + '/800/600'],
                    specs: {},
                    seller: { name: 'Admin', phone: 'N/A' },
                    status: 'Active'
                };
                const updated = [newItem, ...list];
                await saveJSON('products', updated);
            }

            // navigate back to products manager
            navigation.navigate('ManageProducts');
        } catch (e) {
            console.warn('save error', e);
            alert('Could not save (UI demo)');
        }
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            <Header showBack title={edit ? 'Edit Product' : 'Add Product'} onBack={() => navigation.goBack()} />
            <ScrollView contentContainerStyle={{ padding: 12 }}>
                <View style={styles.upload}><Text style={{ color: '#666' }}>Image picker (UI only)</Text></View>
                <TextInput placeholder="Product name" value={title} onChangeText={setTitle} style={styles.input} />
                <TextInput placeholder="Price" value={price} onChangeText={setPrice} style={styles.input} keyboardType="numeric" />

                <Text style={{ marginTop: 8, fontWeight: '700' }}>Category</Text>
                <View style={styles.pickerWrap}>
                    <Picker selectedValue={category} onValueChange={(v) => setCategory(v)}>
                        {categoriesData.map((c) => <Picker.Item label={c.title} value={c.id} key={c.id} />)}
                    </Picker>
                </View>

                <Text style={{ marginTop: 8, fontWeight: '700' }}>Sub-category</Text>
                <View style={styles.pickerWrap}>
                    <Picker selectedValue={subcategory} onValueChange={(v) => setSubcategory(v)}>
                        {(categoriesData.find((c) => c.id === category)?.subcategories || []).map((s, idx) => <Picker.Item label={s} value={s} key={s + idx} />)}
                    </Picker>
                </View>

                <Text style={{ marginTop: 8, fontWeight: '700' }}>Condition</Text>
                <View style={styles.pickerWrap}>
                    <Picker selectedValue={condition} onValueChange={(v) => setCondition(v)}>
                        <Picker.Item label="New" value="New" />
                        <Picker.Item label="Used" value="Used" />
                    </Picker>
                </View>

                <TextInput placeholder="Location" value={location} onChangeText={setLocation} style={styles.input} />
                <TextInput placeholder="Description" value={description} onChangeText={setDescription} style={[styles.input, { height: 120 }]} multiline />

                <TouchableOpacity style={styles.submit} onPress={handleSubmit}><Text style={{ color: '#fff', fontWeight: '700' }}>Save</Text></TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    upload: { height: 120, backgroundColor: '#fafafa', borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
    input: { borderWidth: 1, borderColor: '#eee', padding: 10, borderRadius: 6, marginTop: 8 },
    pickerWrap: { borderWidth: 1, borderColor: '#eee', borderRadius: 6, marginTop: 6 },
    submit: { backgroundColor: '#007bff', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 12 },
});
