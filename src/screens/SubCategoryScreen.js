import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SubCategoryScreen({ route, navigation }) {
    const { category } = route.params;
    
    const items = category.subcategories.map((sub, idx) => ({
        id: idx.toString(),
        title: sub,
        icon: category.icon || 'cube-outline'
    }));

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.title}>Classifieds</Text>
                <View style={{ width: 24 }} />
            </View>

            <Text style={styles.allLabel}>All Classifieds</Text>

            <FlatList
                data={items}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.item}
                        onPress={() => navigation.navigate('ProductList', { category, subcategory: item.title })}
                    >
                        <View style={styles.iconContainer}>
                            <Ionicons name={item.icon} size={24} color={COLORS.mediumGreen} />
                        </View>
                        <Text style={styles.itemText}>{item.title}</Text>
                        <Ionicons name="chevron-forward" size={20} color="#999" />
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
    allLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 12,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        paddingHorizontal: 12,
        paddingVertical: 14,
        marginBottom: 10,
        borderRadius: 8,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 6,
        backgroundColor: '#e8f8f9',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    itemText: {
        flex: 1,
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
    },
});
