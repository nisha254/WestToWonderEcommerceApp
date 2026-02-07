import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

const blogs = [
    {
        id: '1',
        title: '10 Tips for Safe Online Buying',
        category: 'Safety',
        date: '2024-01-18',
        readTime: '5 min read',
        image: 'https://picsum.photos/seed/blog1/300/150',
        excerpt: 'Learn how to protect yourself from scams and ensure safe transactions on the platform...'
    },
    {
        id: '2',
        title: 'How to Price Your Items Right',
        category: 'Selling Tips',
        date: '2024-01-15',
        readTime: '4 min read',
        image: 'https://picsum.photos/seed/blog2/300/150',
        excerpt: 'Master the art of pricing and increase your chances of selling faster...'
    },
    {
        id: '3',
        title: 'Best Practices for Product Photos',
        category: 'Photography',
        date: '2024-01-12',
        readTime: '6 min read',
        image: 'https://picsum.photos/seed/blog3/300/150',
        excerpt: 'High-quality photos can significantly improve your listing performance. Here\'s how to take them...'
    },
    {
        id: '4',
        title: 'Understanding Our Verification Process',
        category: 'Community',
        date: '2024-01-10',
        readTime: '3 min read',
        image: 'https://picsum.photos/seed/blog4/300/150',
        excerpt: 'Find out how buyer and seller verification works on our platform...'
    },
    {
        id: '5',
        title: 'New Features This Month',
        category: 'Updates',
        date: '2024-01-08',
        readTime: '4 min read',
        image: 'https://picsum.photos/seed/blog5/300/150',
        excerpt: 'Check out the latest features we\'ve launched to improve your experience...'
    },
    {
        id: '6',
        title: 'Payment Methods Explained',
        category: 'Payments',
        date: '2024-01-05',
        readTime: '5 min read',
        image: 'https://picsum.photos/seed/blog6/300/150',
        excerpt: 'Understand all available payment methods and choose the one that works best for you...'
    },
];

const getCategoryColor = (category) => {
    const colors = {
        'Safety': '#ff4444',
        'Selling Tips': COLORS.mediumGreen,
        'Photography': '#28a745',
        'Community': '#ff7b63',
        'Updates': '#ff9500',
        'Payments': '#9c27b0'
    };
    return colors[category] || COLORS.mediumGreen;
};

export default function BlogsScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.title}>Blog</Text>
                <TouchableOpacity>
                    <Ionicons name="search" size={24} color="#333" />
                </TouchableOpacity>
            </View>

            <View style={styles.heroCard}>
                <Text style={styles.heroTitle}>Learn & Grow</Text>
                <Text style={styles.heroSubtitle}>Read our latest tips, guides, and updates to make the most of your selling and buying experience</Text>
            </View>

            <FlatList
                data={blogs}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.blogCard}>
                        <Image source={{ uri: item.image }} style={styles.blogImage} />
                        <View style={styles.blogContent}>
                            <View style={styles.blogMeta}>
                                <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(item.category) + '20' }]}>
                                    <Text style={[styles.categoryText, { color: getCategoryColor(item.category) }]}>
                                        {item.category}
                                    </Text>
                                </View>
                                <Text style={styles.readTime}>{item.readTime}</Text>
                            </View>
                            <Text style={styles.blogTitle}>{item.title}</Text>
                            <Text style={styles.blogExcerpt}>{item.excerpt}</Text>
                            <View style={styles.blogFooter}>
                                <Text style={styles.blogDate}>{item.date}</Text>
                                <Ionicons name="arrow-forward" size={16} color={COLORS.mediumGreen} />
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
                ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        backgroundColor: '#fff',
    },
    title: { fontSize: 18, fontWeight: '700', color: '#333' },
    heroCard: {
        backgroundColor: COLORS.mediumGreen,
        marginHorizontal: 16,
        marginVertical: 12,
        borderRadius: 8,
        padding: 16,
    },
    heroTitle: { fontSize: 22, fontWeight: '700', color: '#fff', marginBottom: 8 },
    heroSubtitle: { fontSize: 12, color: '#fff', lineHeight: 18, opacity: 0.9 },
    blogCard: {
        backgroundColor: '#fff',
        borderRadius: 8,
        overflowX: 'hidden',
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    blogImage: { width: '100%', height: 160, resizeMode: 'cover' },
    blogContent: { padding: 12 },
    blogMeta: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 8 },
    categoryBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
    categoryText: { fontSize: 11, fontWeight: '600' },
    readTime: { fontSize: 11, color: '#999', marginLeft: 'auto' },
    blogTitle: { fontSize: 14, fontWeight: '700', color: '#333', marginBottom: 6, lineHeight: 20 },
    blogExcerpt: { fontSize: 12, color: '#666', marginBottom: 10, lineHeight: 18 },
    blogFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    blogDate: { fontSize: 10, color: '#999' },
});
