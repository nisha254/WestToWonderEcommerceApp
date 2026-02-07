import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity } from 'react-native';
import Header from '../components/Header';
import { COLORS } from '../theme';
import productsData from '../data/products';
import categories from '../data/categories';
import ProductCard from '../components/ProductCard';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

// Live search with recent searches and category chips
export default function SearchScreen({ navigation }) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [sortOption, setSortOption] = useState('relevance');
    const [recent, setRecent] = useState([]);
    const timer = useRef(null);

    useEffect(() => {
        (async () => {
            try {
                const raw = await AsyncStorage.getItem('@recent_searches');
                setRecent(raw ? JSON.parse(raw) : []);
            } catch (e) {}
        })();
    }, []);

    useEffect(() => {
        // debounce
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => {
            runSearch(query);
        }, 300);
        return () => clearTimeout(timer.current);
    }, [query]);

    async function saveRecent(q) {
        if (!q) return;
        const next = [q, ...recent.filter(r => r !== q)].slice(0, 8);
        setRecent(next);
        try { await AsyncStorage.setItem('@recent_searches', JSON.stringify(next)); } catch (e) {}
    }

    function runSearch(q) {
        const ql = q.trim().toLowerCase();
        if (!ql) {
            setResults([]);
            return;
        }

        const matched = productsData.filter((p) => {
            return (
                p.title.toLowerCase().includes(ql) ||
                p.description.toLowerCase().includes(ql) ||
                p.subcategory.toLowerCase().includes(ql) ||
                p.location.toLowerCase().includes(ql)
            );
        });
        // apply sorting
        const sorted = [...matched];
        if (sortOption === 'price_asc') {
            sorted.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
        } else if (sortOption === 'price_desc') {
            sorted.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
        } else if (sortOption === 'location') {
            sorted.sort((a, b) => a.location.localeCompare(b.location));
        }

        setResults(sorted);
    }

    function handleSubmit(q) {
        saveRecent(q);
        runSearch(q);
    }

    return (
        <SafeAreaView style={styles.container}>
            <Header showBack title="Search" onBack={() => navigation.goBack()} />

            <View style={styles.inner}>
                <View style={styles.inputRow}>
                    <TextInput
                        testID="search-input"
                        placeholder="Search for products, e.g. 'Microscope'"
                        style={styles.input}
                        value={query}
                        onChangeText={setQuery}
                        onSubmitEditing={(e) => handleSubmit(e.nativeEvent.text)}
                        returnKeyType="search"
                        autoFocus
                    />
                    {query.length > 0 ? (
                        <Text style={styles.clearBtn} onPress={() => setQuery('')}>✕</Text>
                    ) : null}
                </View>

                <View style={styles.sortRow}>
                    <Text style={styles.sortLabel}>Sort:</Text>
                    <Text onPress={() => { setSortOption('relevance'); runSearch(query); }} style={[styles.sortOpt, sortOption === 'relevance' ? styles.sortActive : null]}>Relevance</Text>
                    <Text onPress={() => { setSortOption('price_asc'); runSearch(query); }} style={[styles.sortOpt, sortOption === 'price_asc' ? styles.sortActive : null]}>Price ↑</Text>
                    <Text onPress={() => { setSortOption('price_desc'); runSearch(query); }} style={[styles.sortOpt, sortOption === 'price_desc' ? styles.sortActive : null]}>Price ↓</Text>
                    <Text onPress={() => { setSortOption('location'); runSearch(query); }} style={[styles.sortOpt, sortOption === 'location' ? styles.sortActive : null]}>Location</Text>
                </View>

                {query.length === 0 ? (
                    <View>
                        <View style={styles.recentRow}>
                            <Text style={styles.sectionTitle}>Recent searches</Text>
                            {recent.length > 0 ? (
                                <TouchableOpacity onPress={async () => { setRecent([]); await AsyncStorage.removeItem('@recent_searches'); }}>
                                    <Text style={styles.clearRecent}>Clear</Text>
                                </TouchableOpacity>
                            ) : null}
                        </View>

                        {recent.length > 0 ? (
                            <FlatList
                                horizontal
                                data={recent}
                                keyExtractor={(it, idx) => `recent-${idx}`}
                                renderItem={({ item, index }) => (
                                    <TouchableOpacity testID={`recent-item-${index}`} accessibilityLabel={`recent-item-${index}`} onPress={() => { setQuery(item); handleSubmit(item); }} style={styles.chip}>
                                        <Text>{item}</Text>
                                    </TouchableOpacity>
                                )}
                                style={{ marginBottom: 12 }}
                                showsHorizontalScrollIndicator={false}
                            />
                        ) : null}

                        <Text style={[styles.sectionTitle, { marginTop: 6 }]}>Popular categories</Text>

                        <FlatList
                            horizontal
                            data={categories.slice(0, 8)}
                            keyExtractor={(it) => it.id}
                            renderItem={({ item }) => (
                                <TouchableOpacity testID={`category-chip-${item.id}`} accessibilityLabel={`category-chip-${item.id}`} onPress={() => { setQuery(item.name); handleSubmit(item.name); }} style={styles.chip}>
                                    <Text>{item.name}</Text>
                                </TouchableOpacity>
                            )}
                            showsHorizontalScrollIndicator={false}
                        />

                        <View style={{ height: 12 }} />
                    </View>
                ) : (
                    <FlatList
                        data={results}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <ProductCard product={item} onPress={() => navigation.navigate('ProductDetails', { product: item })} highlightQuery={query} />
                        )}
                        ListEmptyComponent={() => (
                            <View style={styles.placeholder}>
                                <Text style={{ color: '#666' }}>No results for "{query}"</Text>
                            </View>
                        )}
                    />
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    inner: { padding: 12, flex: 1 },
    input: { borderWidth: 1, borderColor: '#eee', padding: 12, borderRadius: 8, marginBottom: 12 },
    placeholder: { marginTop: 24, padding: 16, backgroundColor: '#fafafa', borderRadius: 8, alignItems: 'center' },
    sortRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
    sortLabel: { marginRight: 8, color: '#333' },
    sortOpt: { marginRight: 12, color: '#555' },
    sortActive: { color: COLORS.mediumGreen, fontWeight: '700' },
    inputRow: { flexDirection: 'row', alignItems: 'center' },
    clearBtn: { marginLeft: 8, color: '#999' },
    chip: { backgroundColor: '#fff', padding: 10, borderRadius: 20, borderWidth: 1, borderColor: '#eee', marginRight: 8 },
    sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
    recentRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
    clearRecent: { color: '#888' }
});
