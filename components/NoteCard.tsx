import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View, useColorScheme } from 'react-native';
import { BorderRadius, Colors, Shadow, Spacing } from '../constants/theme';
import { Note } from '../services/storage';

interface NoteCardProps {
    note: Note;
}

export default function NoteCard({ note }: NoteCardProps) {
    const router = useRouter();
    const colorScheme = useColorScheme();
    const colors = colorScheme === 'dark' ? Colors.dark : Colors.light;

    return (
        <Pressable
            style={({ pressed }) => [
                styles.card,
                { backgroundColor: colors.surface, borderColor: colors.border },
                pressed && styles.cardPressed
            ]}
            onPress={() => router.push(`/note/${note.id}`)}
        >
            <Image source={{ uri: note.imageUri }} style={styles.thumbnail} />
            <View style={styles.content}>
                <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>{note.title}</Text>
                <Text style={[styles.date, { color: colors.textSecondary }]}>
                    {new Date(note.date).toLocaleDateString('es-AR')}
                </Text>
            </View>
            <View style={[styles.arrow, { borderLeftColor: colors.border }]}>
                <Text style={[styles.arrowText, { color: colors.textSecondary }]}>›</Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        borderRadius: BorderRadius.lg,
        overflow: 'hidden',
        alignItems: 'center',
        borderWidth: 1,
        ...Shadow.md,
    },
    cardPressed: {
        opacity: 0.8,
    },
    thumbnail: {
        width: 100,
        height: 100,
        resizeMode: 'cover',
    },
    content: {
        flex: 1,
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        justifyContent: 'center',
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: Spacing.sm,
    },
    date: {
        fontSize: 12,
    },
    arrow: {
        paddingRight: Spacing.lg,
        borderLeftWidth: 1,
        height: '100%',
        justifyContent: 'center',
        paddingLeft: Spacing.md,
    },
    arrowText: {
        fontSize: 20,
        fontWeight: '300',
    },
});
