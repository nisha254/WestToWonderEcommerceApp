import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Image, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import products from '../data/products';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ProductListScreen({ route, navigation }) {
    const insets = useSafeAreaInsets();
    const FOOTER_HEIGHT = 40;
    const { category, subcategory, title, filter } = route.params || {};
    const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'
    const [searchText, setSearchText] = useState('');
    const [filterModalVisible, setFilterModalVisible] = useState(false);
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [sortOption, setSortOption] = useState('relevance');
    const headerTitle = title || subcategory || category?.title || 'Products';

    let filtered = products.filter((p) => {
        if (filter === 'featured') return p.featured === true;
        const matchCategory = category?.id ? p.category === category.id : true;
        const matchSubcategory = subcategory ? p.subcategory === subcategory : true;
        const matchSearch = p.title.toLowerCase().includes(searchText.toLowerCase());
        return matchCategory && matchSubcategory && matchSearch;
    });

    // Apply price filters
    if (minPrice) filtered = filtered.filter(p => parseFloat(p.price) >= parseFloat(minPrice));
    if (maxPrice) filtered = filtered.filter(p => parseFloat(p.price) <= parseFloat(maxPrice));

    // Apply sort
    if (sortOption === 'price_asc') filtered = filtered.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    if (sortOption === 'price_desc') filtered = filtered.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
    if (sortOption === 'newest') filtered = filtered.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

    const [likedProducts, setLikedProducts] = useState({});

    const toggleLike = (productId) => {
        setLikedProducts(prev => ({
            ...prev,
            [productId]: !prev[productId],
        }));
    };

    const renderListItem = ({ item }) => (
        <TouchableOpacity
            style={styles.listCard}
            onPress={() => navigation.navigate('ProductDetails', { product: item })}
        >
            <Image source={{ uri: item.images[0] }} style={styles.listImage} />
            <View style={styles.listContent}>
                <Text style={styles.price}>${item.price}</Text>
                <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
                <View style={styles.locationRow}>
                    <Ionicons name="location" size={14} color="#999" />
                    <Text style={styles.location} numberOfLines={1}>{item.location}</Text>
                </View>
            </View>
            <TouchableOpacity
                style={styles.likeBtn}
                onPress={(e) => {
                    e.stopPropagation();
                    toggleLike(item.id);
                }}
            >
                <Ionicons
                    name={likedProducts[item.id] ? 'heart' : 'heart-outline'}
                    size={20}
                    color={likedProducts[item.id] ? 'red' : COLORS.mediumGreen}
                />
            </TouchableOpacity>

        </TouchableOpacity>
    );

    const renderGridItem = ({ item }) => (
        <TouchableOpacity
            style={styles.gridCard}
            onPress={() => navigation.navigate('ProductDetails', { product: item })}
        >
            <Image source={{ uri: item.images[0] }} style={styles.gridImage} />
            <Text style={styles.gridPrice}>${item.price}</Text>
            <Text style={styles.gridTitle} numberOfLines={2}>{item.title}</Text>
            <Text style={styles.gridLocation} numberOfLines={1}>{item.location}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{headerTitle}</Text>
                <View style={{ width: 24 }} />
            </View>

            {/* Search and View Toggle */}
            <View style={styles.searchSection}>
                <View style={styles.searchBox}>
                    <Ionicons name="search" size={18} color={COLORS.mediumGreen} />
                    <TextInput
                        placeholder="Search any advertiseme..."
                        style={styles.searchInput}
                        value={searchText}
                        onChangeText={setSearchText}
                    />
                </View>
                {/* <TouchableOpacity
                    style={[styles.viewToggle, viewMode === 'grid' && styles.viewToggleActive]}
                    onPress={() => setViewMode('grid')}
                >
                    <Ionicons name="grid" size={18} color={viewMode === 'grid' ? COLORS.mediumGreen : '#999'} />
                </TouchableOpacity> */}
                <TouchableOpacity
                    style={[styles.viewToggle, viewMode === 'list' && styles.viewToggleActive]}
                    onPress={() => setViewMode('list')}
                >
                    <Ionicons name="list" size={18} color={viewMode === 'list' ? COLORS.mediumGreen : '#999'} />
                </TouchableOpacity>
            </View>

            {/* Products List/Grid */}
            {filtered.length > 0 ? (
                <FlatList
                    data={filtered}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 140 }}
                    numColumns={viewMode === 'grid' ? 2 : 1}
                    columnWrapperStyle={viewMode === 'grid' ? { justifyContent: 'space-between' } : null}
                    scrollEnabled={true}
                    renderItem={viewMode === 'list' ? renderListItem : renderGridItem}
                />
            ) : (
                <View style={styles.emptyState}>
                    <Text style={styles.emptyText}>No products found</Text>
                </View>
            )}

            {/* Filter and Sort Footer */}
            <View style={[styles.footerBar, { bottom: FOOTER_HEIGHT }]}>
                <TouchableOpacity style={styles.footerBtn} onPress={() => setFilterModalVisible(true)}>
                    <Ionicons name="filter" size={18} color="#333" />
                    <Text style={styles.footerBtnText}>Filter</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerBtn} onPress={() => setSortOption(sortOption === 'price_asc' ? 'price_desc' : 'price_asc')}>
                    <Ionicons name="swap-vertical" size={18} color="#333" />
                    <Text style={styles.footerBtnText}>Sort: {sortOption === 'price_asc' ? 'Price ↑' : sortOption === 'price_desc' ? 'Price ↓' : 'Default'}</Text>
                </TouchableOpacity>
            </View>

            <Modal visible={filterModalVisible} animationType="slide" transparent>
                <View style={{ flex: 1, justifyContent: 'flex-end' }}>
                    <View style={{ height: 360, backgroundColor: '#fff', borderTopLeftRadius: 12, borderTopRightRadius: 12, padding: 16 }}>
                        <Text style={{ fontSize: 16, fontWeight: '700', marginBottom: 8 }}>Filters</Text>

                        <Text style={{ marginTop: 8, fontWeight: '600' }}>Price Range</Text>
                        <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
                            <TextInput placeholder="Min" keyboardType="numeric" value={minPrice} onChangeText={setMinPrice} style={{ flex: 1, borderWidth: 1, borderColor: '#eee', padding: 8, borderRadius: 8 }} />
                            <TextInput placeholder="Max" keyboardType="numeric" value={maxPrice} onChangeText={setMaxPrice} style={{ flex: 1, borderWidth: 1, borderColor: '#eee', padding: 8, borderRadius: 8 }} />
                        </View>

                        <Text style={{ marginTop: 12, fontWeight: '600' }}>Sort</Text>
                        <View style={{ flexDirection: 'row', marginTop: 8, gap: 8 }}>
                            <TouchableOpacity onPress={() => setSortOption('newest')} style={{ padding: 8, backgroundColor: sortOption === 'newest' ? '#e8f8f9' : '#f5f5f5', borderRadius: 8 }}><Text>Newest</Text></TouchableOpacity>
                            <TouchableOpacity onPress={() => setSortOption('price_asc')} style={{ padding: 8, backgroundColor: sortOption === 'price_asc' ? '#e8f8f9' : '#f5f5f5', borderRadius: 8 }}><Text>Price ↑</Text></TouchableOpacity>
                            <TouchableOpacity onPress={() => setSortOption('price_desc')} style={{ padding: 8, backgroundColor: sortOption === 'price_desc' ? '#e8f8f9' : '#f5f5f5', borderRadius: 8 }}><Text>Price ↓</Text></TouchableOpacity>
                        </View>

                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }}>
                            <TouchableOpacity onPress={() => { setMinPrice(''); setMaxPrice(''); setSortOption('relevance'); setFilterModalVisible(false); }} style={{ padding: 12 }}>
                                <Text style={{ color: '#999' }}>Reset</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => setFilterModalVisible(false)} style={{ backgroundColor: COLORS.mediumGreen, padding: 12, borderRadius: 8 }}>
                                <Text style={{ color: '#fff', fontWeight: '700' }}>Apply</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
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
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#333',
        flex: 1,
        textAlign: 'center',
    },
    searchSection: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 8,
    },
    searchBox: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: '#e8e8e8',
    },
    searchInput: {
        flex: 1,
        marginLeft: 8,
        fontSize: 14,
        color: '#333',
    },
    viewToggle: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: '#f5f5f5',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#e8e8e8',
    },
    viewToggleActive: {
        backgroundColor: '#e8f8f9',
        borderColor: COLORS.mediumGreen,
    },
    listCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 8,
        marginBottom: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#f0f0f0',
        paddingHorizontal: 12,
        paddingVertical: 12,
        alignItems: 'center',
    },
    listImage: {
        width: 100,
        height: 100,
        borderRadius: 8,
        marginRight: 12,
    },
    listContent: {
        flex: 1,
    },
    price: {
        color: COLORS.mediumGreen,
        fontWeight: '700',
        fontSize: 15,
    },
    title: {
        fontSize: 13,
        fontWeight: '600',
        color: '#333',
        marginTop: 4,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 6,
    },
    location: {
        fontSize: 11,
        color: '#999',
        marginLeft: 4,
        flex: 1,
    },
    likeBtn: {
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
    gridCard: {
        width: '47%',
        marginBottom: 12,
        backgroundColor: '#fff',
        borderRadius: 8,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    gridImage: {
        width: '100%',
        height: 120,
        resizeMode: 'cover',
    },
    gridPrice: {
        color: COLORS.mediumGreen,
        fontWeight: '700',
        fontSize: 14,
        paddingHorizontal: 8,
        paddingTop: 8,
    },
    gridTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: '#333',
        paddingHorizontal: 8,
        marginTop: 2,
    },
    gridLocation: {
        fontSize: 10,
        color: '#999',
        paddingHorizontal: 8,
        paddingBottom: 8,
        marginTop: 2,
    },
    emptyState: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyText: {
        color: '#999',
        fontSize: 16,
    },
    footerBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        height: 64,
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingBottom: 8,
    },
    footerBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    footerBtnText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
    },
});
