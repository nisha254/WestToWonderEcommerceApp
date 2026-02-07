import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

export default function ProductCard({ product, onPress, highlightQuery = '' }) {
    const highlight = (text = '', q = '') => {
        if (!q) return <Text style={styles.title}>{text}</Text>;
        const tq = text.toLowerCase();
        const qq = q.toLowerCase();
        const idx = tq.indexOf(qq);
        if (idx === -1) return <Text style={styles.title}>{text}</Text>;

        const before = text.slice(0, idx);
        const match = text.slice(idx, idx + qq.length);
        const after = text.slice(idx + qq.length);
        return (
            <Text style={styles.title} numberOfLines={2}>
                {before}
                <Text style={styles.highlight}>{match}</Text>
                {after}
            </Text>
        );
    };

    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <Image source={{ uri: product.images[0] }} style={styles.image} />
            <View style={{ flex: 1, paddingLeft: 12 }}>
                {highlight(product.title, highlightQuery)}
                <Text style={styles.price}>${product.price}</Text>
                <Text style={styles.location}>{product.location}</Text>
                <Text style={styles.desc} numberOfLines={2}>{product.description}</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: { flexDirection: 'row', padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee', alignItems: 'center' },
    image: { width: 100, height: 80, borderRadius: 8 },
    title: { fontWeight: '700' },
    price: { color: '#ff6f00', marginTop: 4 },
    location: { color: '#666', marginTop: 4 },
    desc: { color: '#444', marginTop: 6 },
    highlight: { backgroundColor: 'yellow', color: '#000' },
});
