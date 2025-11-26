import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import NoteCard from '../components/NoteCard';
import { Colors, Shadow, Spacing } from '../constants/theme';
import { getNotes, Note } from '../services/storage';

export default function Index() {
    const [notes, setNotes] = useState<Note[]>([]);
    const router = useRouter();
    const colorScheme = useColorScheme();
    const colors = colorScheme === 'dark' ? Colors.dark : Colors.light;

    useFocusEffect(
        useCallback(() => {
            loadNotes();
        }, [])
    );

    const loadNotes = async () => {
        const data = await getNotes();
        setNotes(data);
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom', 'left', 'right']}>
            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Mis Notas</Text>
            </View>
            <FlatList
                data={notes}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <NoteCard note={item} />}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No tienes notas aún</Text>
                        <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>¡Crea una ahora mismo!</Text>
                    </View>
                }
            />
            <Pressable
                style={[styles.fab, { backgroundColor: colors.primary }]}
                onPress={() => router.push('/create')}
            >
                <Text style={styles.fabText}>+</Text>
            </Pressable>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.light.border,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '700',
    },
    list: {
        padding: Spacing.lg,
        gap: Spacing.md,
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 60,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: Spacing.sm,
    },
    emptySubtext: {
        fontSize: 14,
    },
    fab: {
        position: 'absolute',
        right: Spacing.lg,
        bottom: Spacing.lg,
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        ...Shadow.lg,
    },
    fabText: {
        color: 'white',
        fontSize: 28,
        fontWeight: '700',
    },
});
