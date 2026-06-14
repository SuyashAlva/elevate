import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { colors } from '../../src/theme/colors';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { CoachMessage } from '../../src/types';
import { getCoachResponse, getInitialCoachMessage } from '../../src/data/coachResponses';
import { generateId } from '../../src/utils/storage';

export default function CoachScreen() {
  const [messages, setMessages] = useState<CoachMessage[]>([getInitialCoachMessage()]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: CoachMessage = {
      id: generateId(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    setTimeout(() => {
      const response = getCoachResponse(input.trim());
      const coachMessage: CoachMessage = {
        id: generateId(),
        role: 'coach',
        content: response,
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, coachMessage]);
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
    }, 800 + Math.random() * 700);

    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const quickActions = [
    '💪 Motivate me',
    '📋 Plan my day',
    '🎯 Suggest goals',
    '⚡ Suggest habits',
    '🪞 Help me reflect',
    '📈 How am I doing?',
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerAvatar}>
          <Text style={{ fontSize: 24 }}>🤖</Text>
        </View>
        <View>
          <Text style={styles.headerTitle}>AI Coach</Text>
          <Text style={styles.headerStatus}>● Online</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.chatContainer}
        keyboardVerticalOffset={88}
      >
        <ScrollView
          ref={scrollRef}
          style={styles.messages}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
        >
          {messages.map((msg, index) => (
            <Animated.View
              key={msg.id}
              entering={FadeInUp.delay(index === messages.length - 1 ? 100 : 0).duration(300)}
              style={[styles.messageBubble, msg.role === 'user' ? styles.userBubble : styles.coachBubble]}
            >
              {msg.role === 'coach' && <Text style={styles.coachIcon}>🤖</Text>}
              <View style={[styles.bubbleContent, msg.role === 'user' ? styles.userContent : styles.coachContent]}>
                <Text style={[styles.messageText, msg.role === 'user' && styles.userText]}>{msg.content}</Text>
              </View>
            </Animated.View>
          ))}

          {/* Quick Actions */}
          {messages.length <= 2 && (
            <View style={styles.quickActions}>
              {quickActions.map((action, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.quickAction}
                  onPress={() => {
                    setInput(action.slice(2).trim());
                    setTimeout(() => handleSend(), 50);
                  }}
                >
                  <Text style={styles.quickActionText}>{action}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </ScrollView>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Ask your coach..."
            placeholderTextColor={colors.textMuted}
            value={input}
            onChangeText={setInput}
            onSubmitEditing={handleSend}
            returnKeyType="send"
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[styles.sendBtn, !input.trim() && { opacity: 0.3 }]}
            onPress={handleSend}
            disabled={!input.trim()}
          >
            <Text style={styles.sendBtnText}>↑</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.cardBorder,
  },
  headerAvatar: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: colors.card,
    borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  headerStatus: { fontSize: 12, color: colors.success, fontWeight: '500' },
  chatContainer: { flex: 1 },
  messages: { flex: 1 },
  messagesContent: { padding: 20, gap: 12 },
  messageBubble: { flexDirection: 'row', gap: 8, maxWidth: '85%' },
  userBubble: { alignSelf: 'flex-end', flexDirection: 'row-reverse' },
  coachBubble: { alignSelf: 'flex-start' },
  coachIcon: { fontSize: 20, marginTop: 4 },
  bubbleContent: { borderRadius: 18, padding: 14, maxWidth: '100%' },
  userContent: { backgroundColor: colors.primary, borderBottomRightRadius: 4 },
  coachContent: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderBottomLeftRadius: 4 },
  messageText: { fontSize: 15, color: colors.text, lineHeight: 22 },
  userText: { color: '#000' },
  quickActions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  quickAction: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20,
    backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder,
  },
  quickActionText: { fontSize: 13, color: colors.textSecondary, fontWeight: '500' },
  inputContainer: {
    flexDirection: 'row', alignItems: 'flex-end', gap: 10,
    paddingHorizontal: 16, paddingVertical: 12,
    borderTopWidth: 1, borderTopColor: colors.cardBorder, backgroundColor: colors.background,
  },
  input: {
    flex: 1, backgroundColor: colors.card, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10,
    fontSize: 15, color: colors.text, borderWidth: 1, borderColor: colors.cardBorder, maxHeight: 100,
  },
  sendBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  sendBtnText: { fontSize: 20, fontWeight: '700', color: '#000' },
});
