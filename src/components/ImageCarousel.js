import React, { useRef, useState } from 'react';
import { View, ScrollView, Image, Dimensions, StyleSheet } from 'react-native';

const { width } = Dimensions.get('window');

export default function ImageCarousel({ images = [] }) {
    const [active, setActive] = useState(0);
    const ref = useRef(null);

    function onScroll(e) {
        const slide = Math.ceil(e.nativeEvent.contentOffset.x / e.nativeEvent.layoutMeasurement.width);
        setActive(slide);
    }

    return (
        <View>
            <ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={onScroll}
                scrollEventThrottle={16}
                ref={ref}
                style={{ backgroundColor: '#fff' }}
            >
                {images.map((img, i) => (
                    <Image key={i} source={{ uri: img }} style={{ width, height: 260 }} />
                ))}
            </ScrollView>
            <View style={styles.dots}>
                {images.map((_, i) => (
                    <View key={i} style={[styles.dot, active === i ? styles.activeDot : null]} />
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    dots: { position: 'absolute', bottom: 8, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center' },
    dot: { width: 8, height: 8, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.6)', marginHorizontal: 4, borderWidth: 1, borderColor: '#ddd' },
    activeDot: { backgroundColor: '#ff6f00', width: 12, height: 8, borderRadius: 8 },
});
