import React, { useState, useContext, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';
import { COLORS } from '../theme';
import mockDb from '../utils/mockDb';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';

export default function EditProfileScreen({ navigation }) {
    const { user, logout } = useContext(AuthContext);
    const isGuest = !user || user.role === 'guest';
    const [avatar, setAvatar] = useState(user?.avatar || null);

    const [verified, setVerified] = useState(false);

    useEffect(() => {
        async function load() {
            if (user?.role === 'seller') {
                const sellers = await mockDb.getAllSellers();
                const me = sellers.find(s => s.id === user.id);
                setVerified(!!me?.verified);
            }
        }
        const unsub = navigation.addListener('focus', load);
        load();
        return unsub;
    }, []);

    const handleSave = () => {
        Alert.alert('Success', 'Profile updated successfully!');
        // Add your save logic here
    };
     const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
        Alert.alert('Permission required', 'Please allow photo access');
        return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
    });

    if (!result.canceled) {
        setAvatar(result.assets[0].uri);
    }
};

    // Guest Profile View
    if (isGuest) {
        return (
            <SafeAreaView style={styles.container}>
                <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <Ionicons name="arrow-back" size={24} color="#333" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}> Profile</Text>
                        <View style={{ width: 24 }} />
                    </View>

                    {/* Guest User Card */}
                    <View style={styles.profileImageContainer}>
                        <Image
                            source={{ uri: 'https://picsum.photos/seed/guest/100/100' }}
                            style={styles.profileImage}
                        />
                     <TouchableOpacity
                        style={styles.cameraIconContainer}
                        onPress={pickImage}
                    >
                        <Ionicons name="camera" size={20} color="#fff" />
                    </TouchableOpacity>
                    </View>

                    <View style={styles.guestInfo}>
                        <Text style={styles.guestName}>Guest User</Text>
                        <Text style={styles.guestDescription}>
                            Sign in to edit your profile and access all features
                        </Text>
                    </View>
                </ScrollView>
            </SafeAreaView>
        );
    }




    // Authenticated User Profile Edit View
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={{
                flexGrow: 1,
                justifyContent: 'center',
                paddingBottom: 80
            }}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Ionicons name="arrow-back" size={24} color="#333" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}> Profile</Text>
                    <TouchableOpacity onPress={handleSave}>
                        <Text style={styles.saveText}>Save</Text>
                    </TouchableOpacity>
                </View>

                {/* Profile Image */}
                <View style={styles.profileImageContainer}>
                    <Image
                        source={{ uri: avatar || 'https://picsum.photos/seed/wrteam/100/100' }}
                        style={styles.profileImage}
                    />
                    <TouchableOpacity
                        style={styles.cameraIconContainer}
                        onPress={pickImage}
                    >
                        <Ionicons name="camera" size={20} color="#fff" />
                    </TouchableOpacity>
                    {verified && (
                        <View style={styles.verifiedBadgeAbsolute}>
                            <Ionicons name="checkmark-circle" size={24} color={COLORS.mediumGreen} />
                        </View>
                    )}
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#333',
    },
    saveText: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.mediumGreen,
    },
    profileImageContainer: {
        alignItems: 'center',
        marginVertical: 24,
        position: 'relative',
    },
    profileImage: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 3,
        borderColor: '#f0f0f0',
    },
    cameraIconContainer: {
        position: 'absolute',
        bottom: 0,
        right: '35%',
        backgroundColor: COLORS.mediumGreen,
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: '#fff',
    },
    verifiedBadgeAbsolute: {
        position: 'absolute',
        top: 0,
        right: '35%',
        backgroundColor: '#fff',
        borderRadius: 12,
    },
    guestInfo: {
        alignItems: 'center',
        paddingHorizontal: 32,
        marginBottom: 32,
    },
    guestName: {
        fontSize: 24,
        fontWeight: '700',
        color: '#333',
        marginBottom: 8,
    },
    guestDescription: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        lineHeight: 20,
    },
});