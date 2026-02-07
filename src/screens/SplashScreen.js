import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Image } from 'react-native';
import { loadJSON } from '../utils/storage';
import { COLORS, BRAND } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SplashScreen({ navigation }) {
    useEffect(() => {
        const t = setTimeout(async () => {
            const seen = await loadJSON('hasSeenOnboarding', false);
            if (seen) navigation.replace('Main');
            else navigation.replace('Onboarding');
        }, 1400);
        return () => clearTimeout(t);
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <Image source={require('../components/wtw.png')} style={styles.logoImage} />
            <View style={styles.brandingContainer}>
                <Text style={styles.brandPart}>
                    <Text style={styles.waste}>Waste </Text>
                    <Text style={styles.to}>to </Text>
                    <Text style={styles.wonder}>Wonder</Text>
                </Text>
            </View>
            <Text style={styles.tagline}>{BRAND.tagline}</Text>
            <ActivityIndicator size="large" color={COLORS.mediumGreen} style={{ marginTop: 30 }} />
            <Text style={styles.credit}>Transforming Tomorrow, Today</Text>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoImage: {
        width: 80,
        height: 80,
        resizeMode: 'contain',
        marginBottom: 20,
    },
    brandingContainer: {
        alignItems: 'center',
    },
    brandPart: {
        fontSize: 32,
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
    tagline: {
        color: COLORS.textLight,
        marginTop: 8,
        fontSize: 14,
        fontWeight: '600',
    },
    credit: {
        position: 'absolute',
        bottom: 14,
        color: COLORS.textMuted,
        fontSize: 11,
        fontWeight: '500',
    }
});
