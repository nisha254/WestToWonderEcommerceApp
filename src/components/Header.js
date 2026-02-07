import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Header({ title = '', showBack = false, onBack = () => { }, rightIcon, onRightPress = () => { } }) {
    return (
        <View style={styles.container}>
            <View style={styles.left}>
                {showBack ? (
                    <TouchableOpacity onPress={onBack} style={styles.iconBtn}>
                        <Ionicons name="chevron-back" size={22} color="#333" />
                    </TouchableOpacity>
                ) : null}
            </View>

            <View style={styles.center}>
                <Text numberOfLines={1} style={styles.title}>{title}</Text>
            </View>

            <View style={styles.right}>
                {rightIcon ? (
                    <TouchableOpacity onPress={onRightPress} style={styles.iconBtn}>
                        <Ionicons name={rightIcon} size={22} color="#333" />
                    </TouchableOpacity>
                ) : null}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        paddingHorizontal: 12,
    },
    left: { width: 48, alignItems: 'flex-start' },
    center: { flex: 1, alignItems: 'center' },
    right: { width: 48, alignItems: 'flex-end' },
    title: { fontSize: 16, fontWeight: '700', color: '#222', maxWidth: '100%' },
    iconBtn: { padding: 6 },
});
