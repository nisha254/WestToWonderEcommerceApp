import React, { useContext, useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import categories from '../data/categories';
import products from '../data/products';
import { LocationContext } from '../context/LocationContext';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../theme';

const PROMO_BANNERS = [
    'https://picsum.photos/seed/promo1/800/300',
    'https://picsum.photos/seed/promo2/800/300',
    'https://picsum.photos/seed/promo3/800/300',
];
const SCREEN_WIDTH = Dimensions.get('window').width;

const categoryIcons = {
    kitchen: 'home-outline',
    house: 'home-outline',
    office: 'briefcase-outline',
    lab: 'flask-outline',
};

const categoryDisplayNames = [
    { name: 'Home appliances', icon: 'home-outline' },
    { name: 'Furniture, Home & Gard...', icon: 'sofa-outline' },
    { name: 'Clothing & Accessories', icon: 'shirt-outline' },
    { name: 'Pet', icon: 'paw-outline' },
    { name: 'Cars, Vehic', icon: 'car-outline' },
];

export default function HomeScreen({ navigation }) {
    const { location } = useContext(LocationContext);
const [likedProducts, setLikedProducts] = useState({});

    const insets = useSafeAreaInsets();
    const [promoBannerIndex, setPromoBannerIndex] = useState(0);
    const promoBannerRef = useRef(null);
    const toggleLike = (productId) => {
        setLikedProducts(prev => ({
            ...prev,
            [productId]: !prev[productId],
        }));
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}>
                {/* Logo Header */}
                <View style={styles.header}>
                    {/* <Image source={require('../components/wtw.png')} style={styles.logoImage} /> */}
                    <View style={{ display: 'flex', flexDirection: 'row' }}>
                        <Text style={styles.brandPart}>
                            <Text style={styles.waste}>Waste </Text>
                            <Text style={styles.to}>to </Text>
                            <Text style={styles.wonder}>Wonder</Text>
                        </Text>
                    </View>
                    <TouchableOpacity onPress={() => navigation.navigate('NotificationSettings')}>
                        <Ionicons name="notifications-outline" size={24} color={COLORS.mediumGreen} />
                    </TouchableOpacity>
                </View>

                {/* Location and Search */}
                <View style={styles.header}>
                    <TouchableOpacity testID="location-chip" accessibilityLabel="location-chip" style={styles.locationChip} onPress={() => navigation.navigate('Location')}>
                        <Ionicons name="location" size={18} color={COLORS.mediumGreen} />
                        <View style={{ marginLeft: 8, flex: 1 }}>
                            <Text style={{ fontSize: 12, color: '#666' }}>Location</Text>
                            <Text style={{ fontWeight: '700', color: '#333' }}>{location || 'Bhuj, Gujarat, India'}</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={18} color="#999" />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity testID="home-search-box" accessibilityLabel="home-search-box" style={styles.searchBox} onPress={() => navigation.navigate('Category')}>
                    <Ionicons name="search" size={20} color={COLORS.mediumGreen} />
                    <Text style={{ marginLeft: 12, color: '#999', flex: 1 }}>Search any advertisement...</Text>
                </TouchableOpacity>

                {/* Scrollable Promotional Banners */}
                <View style={styles.promoBannersSection}>
                    <ScrollView
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        ref={promoBannerRef}
                        onMomentumScrollEnd={(e) => {
                            const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
                            setPromoBannerIndex(idx);
                        }}
                        scrollEventThrottle={16}
                    >
                        {PROMO_BANNERS.map((uri, i) => (
                            <Image key={i} source={{ uri }} style={[styles.promoBannerImage, { width: SCREEN_WIDTH - 32 }]} />
                        ))}
                    </ScrollView>
                    <View style={styles.promoDots}>
                        {PROMO_BANNERS.map((_, i) => (
                            <View key={i} style={[styles.promoDot, promoBannerIndex === i && styles.promoDotActive]} />
                        ))}
                    </View>
                </View>

                {/* Categories */}
                <View style={styles.categoriesSection}>
                    {categories.slice(0, 5).map((cat) => (
                        <TouchableOpacity key={cat.id} testID={`category-${cat.id}`} accessibilityLabel={`category-${cat.id}`} style={styles.categoryItem} onPress={() => navigation.navigate('SubCategory', { category: cat })}>
                            <View style={styles.categoryIcon}>
                                <Ionicons name={cat.icon} size={28} color="#333" />
                            </View>
                            <Text style={styles.categoryLabel}>{cat.title}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Top Cars Section */}
                <View style={styles.sectionHeader}>
                    <Text style={{ fontSize: 18, fontWeight: '700' }}>Top Deals Near You</Text>
                    <TouchableOpacity testID="see-all-topdeals" accessibilityLabel="see-all-topdeals" onPress={() => navigation.navigate('ProductList', { filter: 'featured', title: 'Top Deals Near You' })}>
                        <Text style={{ color: '#999', fontWeight: '600' }}>See All</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.productsGrid}>
                    {products.map((prod, idx) => (
                        <TouchableOpacity key={prod.id} testID={`product-card-${prod.id}`} accessibilityLabel={`product-card-${prod.id}`} style={[styles.productCard, idx % 2 === 1 && { marginLeft: 8 }]} onPress={() => navigation.navigate('ProductDetails', { product: prod })}>
                            <View style={styles.productImageWrapper}>
                                <Image source={{ uri: prod.images[0] }} style={styles.productImage} />
                                {idx < 2 && <View style={styles.featuredBadge}><Text style={{ color: '#fff', fontWeight: '700', fontSize: 10 }}>Featured</Text></View>}
                                <TouchableOpacity
                                    style={styles.likeBtn}
                                    onPress={(e) => {
                                        e.stopPropagation();
                                        toggleLike(prod.id);
                                    }}
                                >
                                    <Ionicons
                                        name={likedProducts[prod.id] ? 'heart' : 'heart-outline'}
                                        size={20}
                                        color={likedProducts[prod.id] ? 'red' : COLORS.mediumGreen}
                                    />
                                </TouchableOpacity>

                            </View>
                            <Text style={styles.price}>${prod.price}</Text>
                            <Text style={styles.title} numberOfLines={2}>{prod.title}</Text>
                            <Text style={styles.location}>📍 {prod.location}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>


        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        paddingHorizontal: 16,
        paddingTop: 10,
        paddingBottom: 6,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    logoImage: {
        width: 40,
        height: 40,
        resizeMode: 'contain',
    },
    brandPart: {
        fontSize: 22,
        fontWeight: '800',
    },
    waste: {
        color: COLORS.darkGrey,  // Grey
    },
    to: {
        color: COLORS.lightGreen,  // Green transition
    },
    wonder: {
        color: COLORS.darkGreen,   // Green positive
    },
    locationChip: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#f9f9f9',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 6,
    },
    searchBox: {
        marginHorizontal: 16,
        marginVertical: 12,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#e8e8e8',
    },
    promoBannersSection: {
        marginHorizontal: 16,
        marginVertical: 12,
        borderRadius: 12,
        overflow: 'hidden',
        height: 150,
    },
    promoBannerImage: {
        height: 150,
        resizeMode: 'cover',
        marginHorizontal: 8,
        borderRadius: 12,
    },
    promoDots: {
        position: 'absolute',
        bottom: 8,
        alignSelf: 'center',
        flexDirection: 'row',
        gap: 6,
        alignItems: 'center',
        left: 158,
        right: 0,
    },
    promoDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(255,255,255,0.6)',
    },
    promoDotActive: {
        backgroundColor: '#fff',
        width: 24,
    },
    categoriesSection: {
        paddingHorizontal: 12,
        marginVertical: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    categoryItem: {
        alignItems: 'center',
        width: '18%',
    },
    categoryIcon: {
        width: 50,
        height: 50,
        borderRadius: 10,
        backgroundColor: '#f0f0f0',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 6,
    },
    categoryLabel: {
        fontSize: 11,
        fontWeight: '600',
        textAlign: 'center',
        color: '#333',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginVertical: 8,
    },
    productsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 12,
        paddingBottom: 12,
    },
    productCard: {
        width: '48%',
        marginBottom: 16,
        backgroundColor: '#fff',
        borderRadius: 8,
        overflow: 'hidden',
    },
    productImageWrapper: {
        position: 'relative',
        width: '100%',
        height: 160,
    },
    productImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    featuredBadge: {
        position: 'absolute',
        top: 8,
        left: 8,
        backgroundColor: COLORS.mediumGreen,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    likeBtn: {
        position: 'absolute',
        bottom: 8,
        right: 8,
        backgroundColor: '#fff',
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
    },
    price: {
        color: COLORS.mediumGreen,
        fontWeight: '700',
        fontSize: 16,
        paddingHorizontal: 8,
        paddingTop: 8,
    },
    title: {
        color: '#333',
        fontWeight: '600',
        fontSize: 13,
        paddingHorizontal: 8,
        marginTop: 2,
    },
    location: {
        color: '#999',
        fontSize: 11,
        paddingHorizontal: 8,
        paddingBottom: 8,
        marginTop: 2,
    },
    bottomNav: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 70,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#e8e8e8',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    navItem: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        height: '100%',
    },
    navLabel: {
        fontSize: 11,
        color: COLORS.mediumGreen,
        marginTop: 2,
        fontWeight: '600',
    },
    addBtn: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.mediumGreen,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
        elevation: 4,
    },
});
