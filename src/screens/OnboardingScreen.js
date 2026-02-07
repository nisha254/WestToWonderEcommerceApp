import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { saveJSON } from '../utils/storage';
import { COLORS, BRAND } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const slides = [
    {
        id: 's1',
        image: 'https://picsum.photos/seed/onb1/800/600',
        title: 'Click Photo',
        desc: 'Take a photo of the product you want to let go of.'
    },
    {
        id: 's2',
        image: 'https://picsum.photos/seed/onb2/800/600',
        title: 'Welcome back',
        desc: 'Login with Phone Number to continue.'
    },
    {
        id: 's3',
        image: 'https://picsum.photos/seed/onb3/800/600',
        title: "What's your location?",
        desc: 'Enjoy a personalized buying and selling experience by telling us your location.'
    }
];

export default function OnboardingScreen({ navigation }) {
    const [index, setIndex] = useState(0);

    const next = async () => {
        if (index < slides.length - 1) {
            setIndex(index + 1);
        } else {
            await saveJSON('hasSeenOnboarding', true);
            navigation.replace('Login');
        }
    };

    const skip = async () => {
        await saveJSON('hasSeenOnboarding', true);
        navigation.replace('Login');
    };

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.container}>
                {/* Logo Header */}
                <View style={styles.header}>
                    <Image source={require('../components/wtw.png')} style={styles.logoImage} />
                    <Text style={styles.brandName}>{BRAND.name}</Text>
                </View>

                <TouchableOpacity style={styles.skip} onPress={skip}>
                    <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>

                <Image source={{ uri: slides[index].image }} style={styles.image} />

                <View style={styles.content}>
                    <Text style={styles.title}>{slides[index].title}</Text>
                    <Text style={styles.desc}>{slides[index].desc}</Text>

                    <View style={styles.dots}>
                        {slides.map((s, i) => (
                            <View key={s.id} style={[styles.dot, i === index ? styles.dotActive : null]} />
                        ))}
                    </View>

                    <TouchableOpacity style={styles.nextBtn} onPress={next}>
                        <Text style={styles.nextArrow}>→</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.signIn} onPress={() => navigation.navigate('Login')}>
                        <Text style={styles.signInText}>Sign in</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: COLORS.white },
    container: { flex: 1, alignItems: 'center', justifyContent: 'space-between' },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 12,
        paddingHorizontal: 16,
    },
    logoImage: {
        width: 40,
        height: 40,
        resizeMode: 'contain',
        marginRight: 8,
    },
    brandName: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.darkGrey,
    },
    skip: { position: 'absolute', top: 16, right: 16, zIndex: 10 },
    skipText: { color: COLORS.mediumGreen, fontWeight: '600', fontSize: 14 },
    image: { width: width * 0.8, height: width * 0.6, marginTop: 40, resizeMode: 'contain' },
    content: { width: '100%', alignItems: 'center', paddingHorizontal: 24, paddingBottom: 24 },
    title: { fontSize: 26, fontWeight: '700', marginTop: 12, color: COLORS.textDark },
    desc: { textAlign: 'center', color: COLORS.textLight, marginTop: 8, paddingHorizontal: 12 },
    dots: { flexDirection: 'row', marginTop: 16 },
    dot: { width: 8, height: 8, borderRadius: 8, backgroundColor: '#d9d9d9', marginHorizontal: 6 },
    dotActive: { backgroundColor: COLORS.mediumGreen },
    nextBtn: {
        marginTop: 18,
        backgroundColor: COLORS.mediumGreen,
        width: 64,
        height: 64,
        borderRadius: 32,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 6,
    },
    nextArrow: { color: COLORS.white, fontSize: 26, fontWeight: '700' },
    signIn: {
        marginTop: 18,
        backgroundColor: COLORS.darkGrey,
        paddingVertical: 12,
        paddingHorizontal: 36,
        borderRadius: 28,
        elevation: 2,
    },
    signInText: { color: COLORS.white, fontWeight: '700' }
});
