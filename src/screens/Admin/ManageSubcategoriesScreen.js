import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Alert, LayoutAnimation, Platform, UIManager } from 'react-native';
import Header from '../../components/Header';
import categoriesData from '../../data/categories';
import { loadJSON, saveJSON } from '../../utils/storage';

export default function ManageSubCategoriesScreen({ navigation }) {
    if (Platform.OS === 'android') {
        UIManager.setLayoutAnimationEnabledExperimental && UIManager.setLayoutAnimationEnabledExperimental(true);
    }

    const [categories, setCategories] = useState([]);
    const [selected, setSelected] = useState(null);
    const [newSub, setNewSub] = useState('');

    useEffect(() => {
        (async () => {
            const stored = await loadJSON('categories', null);
            const cats = stored || categoriesData;
            setCategories(cats);
            setSelected(cats[0]?.id || null);
        })();
    }, []);

    useEffect(() => {
        saveJSON('categories', categories);
    }, [categories]);

    function addSub() {
        if (!newSub.trim()) return;
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setCategories((s) => s.map((c) => c.id === selected ? { ...c, subcategories: [newSub, ...(c.subcategories || [])] } : c));
        setNewSub('');
    }

    function removeSub(name) {
        Alert.alert('Delete Sub-category', 'Are you sure you want to delete this sub-category?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete', style: 'destructive', onPress: () => {
                    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                    setCategories((s) => s.map((c) => c.id === selected ? { ...c, subcategories: (c.subcategories || []).filter((sc) => sc !== name) } : c));
                }
            }
        ]);
    }

    const selCat = categories.find((c) => c.id === selected) || categories[0];

    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <Header showBack title="Manage Sub-Categories" onBack={() => navigation.goBack()} />

            <View style={{ padding: 12 }}>
                <Text style={{ fontWeight: '700', marginBottom: 8 }}>Select Category</Text>
                <FlatList horizontal data={categories} keyExtractor={(item) => item.id} renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => setSelected(item.id)} style={[styles.catBtn, selected === item.id ? styles.catActive : null]}>
                        <Text style={{ color: selected === item.id ? '#fff' : '#222' }}>{item.title}</Text>
                    </TouchableOpacity>
                )} />

                <View style={{ marginTop: 16 }}>
                    <Text style={{ fontWeight: '700' }}>Sub-categories for {selCat?.title}</Text>
                    <FlatList data={selCat?.subcategories || []} keyExtractor={(item, idx) => item + idx} renderItem={({ item }) => (
                        <View style={styles.row}>
                            <Text>{item}</Text>
                            <TouchableOpacity style={styles.del} onPress={() => removeSub(item)}><Text style={{ color: '#fff' }}>Delete</Text></TouchableOpacity>
                        </View>
                    )} />

                    <TextInput placeholder="New sub-category" value={newSub} onChangeText={setNewSub} style={styles.input} />
                    <TouchableOpacity style={styles.addBtn} onPress={addSub}><Text style={{ color: '#fff' }}>Add Sub-category</Text></TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    catBtn: { padding: 10, borderRadius: 8, backgroundColor: '#f5f5f5', marginRight: 8 },
    catActive: { backgroundColor: '#007bff' },
    row: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, backgroundColor: '#fafafa', marginTop: 8, borderRadius: 6 },
    del: { backgroundColor: '#dc3545', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
    input: { borderWidth: 1, borderColor: '#eee', padding: 10, borderRadius: 6, marginTop: 12 },
    addBtn: { marginTop: 10, backgroundColor: '#007bff', padding: 12, borderRadius: 6, alignItems: 'center' },
});
