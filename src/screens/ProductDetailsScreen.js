import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, FlatList, Modal, TextInput, Share, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProductDetailsScreen({ route, navigation }) {
    const { product } = route.params;
    const [imageIndex, setImageIndex] = useState(0);
    const [showSafetyTips, setShowSafetyTips] = useState(false);
    const [showOfferModal, setShowOfferModal] = useState(false);
    const [offerAmount, setOfferAmount] = useState('');
    const [offerMessage, setOfferMessage] = useState('');

    const submitOffer = async () => {
        try {
            // lazy import to avoid cycles
            const mockDb = require('../utils/mockDb').default;
            const currentUserRaw = await require('@react-native-async-storage/async-storage').getItem('@ansl_current_user');
            const currentUser = currentUserRaw ? JSON.parse(currentUserRaw) : null;
            await mockDb.createOffer({ listingId: product.id, fromUserId: currentUser?.id || 'guest', amount: Number(offerAmount), message: offerMessage });
            setShowOfferModal(false);
            setOfferAmount('');
            setOfferMessage('');
            alert('Offer sent');
        } catch (err) {
            console.log(err);
            alert('Failed to send offer');
        }
    };
    const [likedProducts, setLikedProducts] = useState({});
    const toggleLike = (productId) => {
        setLikedProducts(prev => ({
            ...prev,
            [productId]: !prev[productId],
        }));
    };


    return (
        <>
            <SafeAreaView style={{ flex: 1 }}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Ionicons name="chevron-back" size={24} color="#333" />
                    </TouchableOpacity>
                    <View style={{ flex: 1 }} />
                    <TouchableOpacity onPress={async () => {
                        try {
                            await Share.share({
                                message: product.title,
                                // OR full content
                                // message: `${product.title}\n\n${product.description}`,
                            });
                        } catch (error) {
                            console.log(error.message);
                        }
                    }}>
                        <Ionicons name="share-social" size={24} color="#333" />
                    </TouchableOpacity>
                </View>

                <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
                    {/* Image Carousel */}
                    <View style={styles.carouselContainer}>
                        <Image source={{ uri: product.images[imageIndex] }} style={styles.image} />
                    
                        <TouchableOpacity
                            style={styles.likeBtn}
                            onPress={(e) => {
                                e.stopPropagation();
                                toggleLike(product.id);
                            }}
                        >
                            <Ionicons
                                name={likedProducts[product.id] ? 'heart' : 'heart-outline'}
                                size={20}
                                color={likedProducts[product.id] ? 'red' : COLORS.mediumGreen}
                            />
                        </TouchableOpacity>


                        {product.images.length > 1 && (
                            <>
                                <TouchableOpacity style={[styles.navBtn, { left: 8 }]} onPress={() => setImageIndex(imageIndex > 0 ? imageIndex - 1 : product.images.length - 1)}>
                                    <Ionicons name="chevron-back" size={28} color="#fff" />
                                </TouchableOpacity>
                                <TouchableOpacity style={[styles.navBtn, { right: 8 }]} onPress={() => setImageIndex(imageIndex < product.images.length - 1 ? imageIndex + 1 : 0)}>
                                    <Ionicons name="chevron-forward" size={28} color="#fff" />
                                </TouchableOpacity>
                                <View style={styles.dotsContainer}>
                                    {product.images.map((_, idx) => (
                                        <TouchableOpacity
                                            key={idx}
                                            onPress={() => setImageIndex(idx)}
                                            style={[styles.dot, idx === imageIndex ? styles.dotActive : null]}
                                        />
                                    ))}
                                </View>
                            </>
                        )}
                    </View>

                    <View style={styles.content}>
                        {/* Title and Price */}
                        <Text style={styles.title}>{product.title}</Text>
                        <Text style={styles.price}>${product.price}</Text>

                        {/* Location and Date */}
                        <View style={styles.locationRow}>
                            <Ionicons name="location" size={14} color={COLORS.mediumGreen} />
                            <Text style={styles.location}>{product.location}</Text>
                            <Text style={styles.date}>20 Sep 2024</Text>
                        </View>

                        {/* Test Ad Banner */}
                        <View style={styles.testAdBanner}>
                            <Text style={{ flex: 1, fontWeight: '700' }}>Test Ad</Text>
                            <Text style={{ color: COLORS.mediumGreen, fontWeight: '600' }}>Nice job!</Text>
                            <Text style={{ color: '#999', fontSize: 11, marginLeft: 8 }}>This is a 468x60 test ad.</Text>
                        </View>

                        {/* Specs Grid */}
                        <View style={styles.specsGrid}>
                            {[
                                { icon: 'pricetag-outline', label: 'Brand', value: product.specs.Brand || 'N/A' },
                                { icon: 'cube-outline', label: 'Model', value: product.specs.Model || 'S321H' },
                                { icon: 'layers-outline', label: 'Type', value: product.specs.Type || 'Over-Ear' },
                                { icon: 'wifi', label: 'Connectivity', value: product.specs.Connectivity || 'Bluetooth, Wireless' },
                                { icon: 'volume-mute-outline', label: 'Noise Cancellation', value: product.specs['Noise Cancellation'] || 'Noise CancellationActive' },
                                { icon: 'battery-half-outline', label: 'Battery Life', value: product.specs['Battery Life'] || '100%' },
                            ].map((spec, idx) => (
                                <View key={idx} style={styles.specCard}>
                                    <Ionicons name={spec.icon} size={20} color={COLORS.mediumGreen} />
                                    <Text style={styles.specLabel}>{spec.label}</Text>
                                    <Text style={styles.specValue}>{spec.value}</Text>
                                </View>
                            ))}
                        </View>

                        {/* Action Buttons */}
                        <TouchableOpacity style={styles.offerBtn} onPress={() => setShowSafetyTips(true)}>
                            <Text style={styles.offerBtnText}>Make an offer</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.chatBtn} onPress={() => navigation.navigate('Chat')}>
                            <Text style={styles.chatBtnText}>Chat</Text>
                        </TouchableOpacity>

                        {/* Offer Modal */}
                        <Modal visible={showOfferModal} animationType="slide" transparent>
                            <KeyboardAvoidingView
                                style={{ flex: 1 }}
                                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                            >
                                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                                    <View style={styles.modalContainer}>
                                        <View style={styles.modalContent}>
                                            <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 12 }}>Make an Offer</Text>
                                            <TextInput placeholder="Offer amount" keyboardType="numeric" value={offerAmount} onChangeText={setOfferAmount} style={{ borderWidth: 1, borderColor: '#eee', padding: 12, borderRadius: 8, marginBottom: 12 }} />
                                            <TextInput placeholder="Message (optional)" value={offerMessage} onChangeText={setOfferMessage} style={{ borderWidth: 1, borderColor: '#eee', padding: 12, borderRadius: 8, marginBottom: 12, height: 100 }} multiline />

                                            <TouchableOpacity style={[styles.continueBtn, { backgroundColor: COLORS.mediumGreen }]} onPress={submitOffer}>
                                                <Text style={{ color: '#fff', fontWeight: '700' }}>Send Offer</Text>
                                            </TouchableOpacity>

                                            <TouchableOpacity style={[styles.continueBtn, { backgroundColor: '#f5f5f5', marginTop: 8 }]} onPress={() => setShowOfferModal(false)}>
                                                <Text style={{ fontWeight: '700', color: '#333' }}>Cancel</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                </TouchableWithoutFeedback>
                            </KeyboardAvoidingView>

                        </Modal>
                    </View>
                </ScrollView>

                {/* Safety Tips Modal */}
                <Modal visible={showSafetyTips} animationType="slide" transparent>
                    <View style={styles.modalContainer}>
                        <View style={styles.modalContent}>
                            <Image source={{ uri: product.images[0] }} style={styles.modalImage} />

                            <Text style={styles.safetyTitle}>Safety Tips</Text>

                            {[
                                'Take necessary precautions when meeting with buyers and sellers.',
                                'Avoid Entering UPI PIN When Receiving Payments.',
                                'Never hand over money or products upfront',
                                'Report user about any suspicious activity.'
                            ].map((tip, idx) => (
                                <View key={idx} style={styles.tipRow}>
                                    <Ionicons name="checkmark-circle" size={20} color={COLORS.mediumGreen} />
                                    <Text style={styles.tipText}>{tip}</Text>
                                </View>
                            ))}

                            <TouchableOpacity style={styles.continueBtn} onPress={() => { setShowSafetyTips(false); setShowOfferModal(true); }}>
                                <Text style={styles.continueBtnText}>Continue to offer</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>
            </SafeAreaView>

        </>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    carouselContainer: {
        position: 'relative',
        width: '100%',
        height: 280,
        backgroundColor: '#e8e8e8',
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    likeBtn: {
        position: 'absolute',
        top: 12,
        right: 12,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
    },
    navBtn: {
        position: 'absolute',
        top: '50%',
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(0,0,0,0.5)',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
    },
    dotsContainer: {
        position: 'absolute',
        bottom: 12,
        alignSelf: 'center',
        flexDirection: 'row',
        gap: 6,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#fff',
    },
    dotActive: {
        backgroundColor: COLORS.mediumGreen,
    },
    content: {
        padding: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#333',
    },
    price: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.mediumGreen,
        marginTop: 8,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        gap: 6,
    },
    location: {
        fontSize: 12,
        color: '#666',
        flex: 1,
    },
    date: {
        fontSize: 12,
        color: '#999',
    },
    testAdBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 6,
        marginTop: 12,
        borderTopWidth: 2,
        borderBottomWidth: 2,
        borderColor: '#333',
    },
    specsGrid: {
        marginTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        paddingTop: 16,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    specCard: {
        width: '48%',
        marginBottom: 16,
    },
    specLabel: {
        fontSize: 12,
        color: '#999',
        marginTop: 4,
    },
    specValue: {
        fontSize: 13,
        fontWeight: '600',
        color: '#333',
        marginTop: 2,
    },
    offerBtn: {
        backgroundColor: COLORS.mediumGreen,
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 16,
    },
    offerBtnText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },
    chatBtn: {
        backgroundColor: COLORS.mediumGreen,
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    chatBtnText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 16,
        maxHeight: '80%',
    },
    modalImage: {
        width: '100%',
        height: 200,
        borderRadius: 12,
        marginBottom: 16,
    },
    safetyTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#333',
        textAlign: 'center',
        marginBottom: 16,
    },
    tipRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 12,
        gap: 12,
    },
    tipText: {
        flex: 1,
        fontSize: 14,
        color: '#333',
        lineHeight: 20,
    },
    continueBtn: {
        backgroundColor: COLORS.mediumGreen,
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 16,
    },
    continueBtnText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },
});
