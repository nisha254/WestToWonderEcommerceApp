import React, { useState, useContext, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Image, Alert } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { COLORS } from '../theme';
import imageUpload from '../utils/imageUploadMock';
import mockDb from '../utils/mockDb';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CreateListingScreen({ navigation, route }) {
    const { user } = useContext(AuthContext);
    const editing = route?.params?.listing || null;

    const [title, setTitle] = useState(editing?.title || '');
    const [price, setPrice] = useState(editing?.price ? String(editing.price) : '');
    const [category, setCategory] = useState(editing?.category || 'Misc');
    const [description, setDescription] = useState(editing?.description || '');
    const [images, setImages] = useState(editing?.images || []);
    const [location, setLocation] = useState(editing?.location || user?.location || 'Bhuj, India');

    const pickImages = async () => {
        try {
            const picked = await imageUpload.pickImagesAsync();
            setImages(prev => [...prev, ...picked.map(p => p.uri)]);
        } catch (err) {
            console.log('pick error', err);
        }
    };

    const handleSave = async () => {
        if (!title || !price) return Alert.alert('Validation', 'Please provide title and price');
        try {
            if (editing) {
                await mockDb.updateListing(editing.id, { title, price: Number(price), category, description, images, location });
            } else {
                await mockDb.createListing({ title, price: Number(price), category, description, images, location, sellerId: user.id });
            }
            navigation.goBack();
        } catch (err) {
            Alert.alert('Error', err.message);
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            <ScrollView contentContainerStyle={{ padding: 16 }}>
                <Text style={styles.label}>Title</Text>
                <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="e.g., iPhone 14 Pro" />

                <Text style={styles.label}>Price</Text>
                <TextInput style={styles.input} value={price} onChangeText={setPrice} keyboardType="numeric" placeholder="e.g., 499" />

                <Text style={styles.label}>Category</Text>
                <TextInput style={styles.input} value={category} onChangeText={setCategory} placeholder="e.g., Electronics" />

                <Text style={styles.label}>Location</Text>
                <TextInput style={styles.input} value={location} onChangeText={setLocation} placeholder="City, Country" />

                <Text style={styles.label}>Description</Text>
                <TextInput style={[styles.input, { height: 120 }]} value={description} onChangeText={setDescription} multiline />

                <Text style={styles.label}>Images</Text>
                <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
                    {images.map((uri, idx) => (
                        <Image key={idx} source={{ uri }} style={{ width: 100, height: 80, borderRadius: 8 }} />
                    ))}
                    <TouchableOpacity style={styles.imageAdd} onPress={pickImages}>
                        <Text style={{ color: COLORS.mediumGreen, fontWeight: '700' }}>+ Add</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                    <Text style={{ color: '#fff', fontWeight: '700' }}>{editing ? 'Update Listing' : 'Publish Listing'}</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    label: { marginTop: 12, fontSize: 13, fontWeight: '600', color: '#333' },
    input: { marginTop: 8, borderWidth: 1, borderColor: '#eee', borderRadius: 8, padding: 12 },
    imageAdd: { width: 100, height: 80, borderRadius: 8, borderWidth: 1, borderColor: '#e6e6e6', justifyContent: 'center', alignItems: 'center' },
    saveBtn: { marginTop: 18, backgroundColor: COLORS.mediumGreen, padding: 14, borderRadius: 10, alignItems: 'center' },
});