import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, TextInput, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ChatDetailScreen({ route, navigation }) {
    const { chat } = route.params;
    const [messages, setMessages] = useState([
        { id: '1', sender: 'other', text: 'Hi, is this item still available?', time: '10:30 AM' },
        { id: '2', sender: 'me', text: 'Yes, it is available', time: '10:31 AM' },
        { id: '3', sender: 'other', text: 'What is the best price you can offer?', time: '10:32 AM' },
    ]);
    const [inputText, setInputText] = useState('');

    const sendMessage = () => {
        if (inputText.trim()) {
            setMessages([...messages, { id: Date.now().toString(), sender: 'me', text: inputText, time: new Date().toLocaleTimeString() }]);
            setInputText('');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={24} color="#333" />
                </TouchableOpacity>
                <View style={styles.headerInfo}>
                    <Image source={{ uri: chat.avatar }} style={styles.avatar} />
                    <View>
                        <Text style={styles.userName}>{chat.name}</Text>
                        <Text style={styles.productName} numberOfLines={1}>{chat.product}</Text>
                    </View>
                </View>
                <TouchableOpacity>
                    <Ionicons name="call" size={20} color={COLORS.mediumGreen} />
                </TouchableOpacity>
            </View>

            {/* Messages */}
            <FlatList
                data={messages}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
                renderItem={({ item }) => (
                    <View style={[styles.messageRow, item.sender === 'me' ? styles.myMessage : styles.otherMessage]}>
                        <View style={[styles.messageBubble, item.sender === 'me' ? styles.myBubble : styles.otherBubble]}>
                            <Text style={[styles.messageText, item.sender === 'me' ? styles.myText : styles.otherText]}>
                                {item.text}
                            </Text>
                            <Text style={[styles.messageTime, item.sender === 'me' ? styles.myTime : styles.otherTime]}>
                                {item.time}
                            </Text>
                        </View>
                    </View>
                )}
            />

            {/* Input */}
            <View style={styles.inputContainer}>
                <TextInput
                    placeholder="Type a message..."
                    style={styles.input}
                    value={inputText}
                    onChangeText={setInputText}
                    placeholderTextColor="#999"
                />
                <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
                    <Ionicons name="send" size={20} color={COLORS.mediumGreen} />
                </TouchableOpacity>
            </View>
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
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        gap: 12,
    },
    headerInfo: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    userName: {
        fontSize: 14,
        fontWeight: '700',
        color: '#333',
    },
    productName: {
        fontSize: 12,
        color: '#999',
        marginTop: 2,
    },
    messageRow: {
        marginBottom: 8,
    },
    myMessage: {
        alignItems: 'flex-end',
    },
    otherMessage: {
        alignItems: 'flex-start',
    },
    messageBubble: {
        maxWidth: '80%',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 12,
    },
    myBubble: {
        backgroundColor: COLORS.mediumGreen,
    },
    otherBubble: {
        backgroundColor: '#f0f0f0',
    },
    messageText: {
        fontSize: 14,
    },
    myText: {
        color: '#fff',
    },
    otherText: {
        color: '#333',
    },
    messageTime: {
        fontSize: 11,
        marginTop: 4,
    },
    myTime: {
        color: '#ddd',
    },
    otherTime: {
        color: '#999',
    },
    inputContainer: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        gap: 8,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 10,
        fontSize: 14,
    },
    sendBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.mediumGreen + '15',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
