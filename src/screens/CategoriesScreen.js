import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import categories from '../data/categories';
import { SafeAreaView } from 'react-native-safe-area-context';

const categoryIcons = {
    'Home appliances': 'home-outline',
    'Furniture': 'sofa-outline',
    'Clothing & Accessories': 'shirt-outline',
    'Pet': 'paw-outline',
    'Cars & Vehicles': 'car-outline',
    'Electronics': 'headphones-outline',
    'Cameras & Imaging': 'camera-outline',
    'Jewelry & Watches': 'watch-outline',
    'Mobile Phones & Tablets': 'phone-portrait-outline',
    'Consoles and Video Games': 'game-controller-outline',
    'Jobs': 'briefcase-outline',
    'Musical instruments': 'musical-notes-outline',
    'Sports': 'basketball-outline',
    'Real Estate': 'home-outline',
    'Services': 'settings-outline',
};

export default function CategoriesScreen({ navigation }) {
    const handleCategoryPress = (category) => {
        navigation.navigate('ProductList', { category });
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.title}>Categories</Text>
                <View style={{ width: 24 }} />
            </View>

            <FlatList
                data={categories}
                keyExtractor={(item) => item.id}
                numColumns={3}
                columnWrapperStyle={styles.row}
                contentContainerStyle={{ paddingBottom: 20 }}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.categoryCard}
                        onPress={() => handleCategoryPress(item)}
                    >
                        <View style={styles.iconContainer}>
                            <Ionicons name={categoryIcons[item.title] || 'cube-outline'} size={40} color={COLORS.mediumGreen} />
                        </View>
                        <Text style={styles.categoryTitle} numberOfLines={2}>{item.title}</Text>
                    </TouchableOpacity>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#333',
    },
    row: {
        justifyContent: 'space-between',
        marginHorizontal: 12,
        marginTop: 12,
    },
    categoryCard: {
        width: '30%',
        aspectRatio: 1,
        backgroundColor: '#e8f8f9',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 8,
    },
    iconContainer: {
        marginBottom: 12,
    },
    categoryTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: '#333',
        textAlign: 'center',
        lineHeight: 16,
    },
});
