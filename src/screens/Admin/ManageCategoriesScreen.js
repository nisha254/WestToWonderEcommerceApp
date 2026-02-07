import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal, TextInput, Alert, LayoutAnimation, Platform, UIManager } from 'react-native';
import Header from '../../components/Header';
import categoriesData from '../../data/categories';
import { loadJSON, saveJSON } from '../../utils/storage';

export default function ManageCategoriesScreen({ navigation }) {
    if (Platform.OS === 'android') {
        UIManager.setLayoutAnimationEnabledExperimental && UIManager.setLayoutAnimationEnabledExperimental(true);
    }

    const [items, setItems] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [newName, setNewName] = useState('');

    useEffect(() => {
        (async () => {
            const stored = await loadJSON('categories', null);
            setItems(stored || categoriesData);
        })();
    }, []);

    useEffect(() => {
        // persist changes
        saveJSON('categories', items);
    }, [items]);

    function handleAdd() {
        if (!newName.trim()) return;
        const id = newName.toLowerCase().replace(/\s+/g, '-');
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setItems((s) => [{ id, title: newName, image: 'https://picsum.photos/seed/' + id + '/200/200', subcategories: [] }, ...s]);
        setNewName('');
        setModalVisible(false);
    }

    function handleDelete(id) {
        Alert.alert('Delete Category', 'Are you sure you want to delete this category?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete', style: 'destructive', onPress: () => {
                    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                    setItems((s) => s.filter((c) => c.id !== id));
                }
            }
        ]);
    }

    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <Header showBack title="Manage Categories" onBack={() => navigation.goBack()} />
            <FlatList
                data={items}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ padding: 12 }}
                renderItem={({ item }) => (
                    <View style={styles.row}>
                        <Text style={{ fontWeight: '700' }}>{item.title}</Text>
                        <View style={{ flexDirection: 'row' }}>
                            <TouchableOpacity style={styles.btn} onPress={() => alert('Edit UI only')}>
                                <Text style={{ color: '#fff' }}>Edit</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.btn, { backgroundColor: '#dc3545' }]} onPress={() => handleDelete(item.id)}>
                                <Text style={{ color: '#fff' }}>Delete</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />

            <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
                <Text style={{ color: '#fff', fontWeight: '700' }}>+ Add</Text>
            </TouchableOpacity>

            <Modal visible={modalVisible} transparent animationType="slide">
                <View style={styles.modalWrap}>
                    <View style={styles.modal}>
                        <Text style={{ fontWeight: '700', fontSize: 18 }}>Add Category</Text>
                        <TextInput value={newName} onChangeText={setNewName} placeholder="Category name" style={styles.input} />
                        <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
                            <TouchableOpacity style={[styles.btn, { marginRight: 8 }]} onPress={handleAdd}><Text style={{ color: '#fff' }}>Save</Text></TouchableOpacity>
                            <TouchableOpacity style={[styles.btn, { backgroundColor: '#6c757d' }]} onPress={() => setModalVisible(false)}><Text style={{ color: '#fff' }}>Cancel</Text></TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    row: { padding: 12, borderRadius: 8, backgroundColor: '#fafafa', marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    btn: { backgroundColor: '#007bff', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 6, marginLeft: 8 },
    fab: { position: 'absolute', right: 16, bottom: 20, backgroundColor: '#007bff', padding: 14, borderRadius: 40, elevation: 6 },
    modalWrap: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
    modal: { width: '90%', backgroundColor: '#fff', padding: 16, borderRadius: 8 },
    input: { borderWidth: 1, borderColor: '#eee', padding: 10, borderRadius: 6, marginTop: 12 },
});
