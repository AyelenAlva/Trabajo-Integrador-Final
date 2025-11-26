import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, Image, Platform, Pressable, ScrollView, StyleSheet, Text, View, useColorScheme } from 'react-native';
import { Colors, Spacing, BorderRadius, Shadow } from '../../constants/theme';
import { deleteNote, getNoteById, Note } from '../../services/storage';

export default function NoteDetail() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const [note, setNote] = useState<Note | null>(null);
    const [loading, setLoading] = useState(true);
    const colorScheme = useColorScheme();
    const colors = colorScheme === 'dark' ? Colors.dark : Colors.light;

    useFocusEffect(
        useCallback(() => {
            loadNote();
        }, [id])
    );

    const loadNote = async () => {
        if (typeof id !== 'string') return;
        setLoading(true);
        const data = await getNoteById(id);
        if (data) {
            setNote(data);
        } else {
            Alert.alert('Error', 'Nota no encontrada');
            router.back();
        }
        setLoading(false);
    };

    const handleDelete = async () => {
        if (Platform.OS === 'web') {
            if (window.confirm('¿Estás seguro de que quieres eliminar esta nota?')) {
                if (note) {
                    await deleteNote(note.id);
                    router.replace('/');
                }
            }
        } else {
            Alert.alert(
                'Eliminar Nota',
                '¿Estás seguro de que quieres eliminar esta nota?',
                [
                    { text: 'Cancelar', style: 'cancel' },
                    {
                        text: 'Eliminar',
                        style: 'destructive',
                        onPress: async () => {
                            if (note) {
                                await deleteNote(note.id);
                                router.replace('/');
                            }
                        },
                    },
                ]
            );
        }
    };

    if (loading) {
        return (
            <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    if (!note) return null;

    return (
        <ScrollView contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}>
            <Image source={{ uri: note.imageUri }} style={styles.image} />

            <View style={[styles.content, { backgroundColor: colors.surface }]}>
                <Text style={[styles.date, { color: colors.textSecondary }]}>
                    {new Date(note.date).toLocaleString('es-AR')}
                </Text>
                <Text style={[styles.title, { color: colors.text }]}>{note.title}</Text>
                <Text style={[styles.description, { color: colors.text }]}>{note.description}</Text>
            </View>

            <View style={styles.actions}>
                <Pressable
                    style={({ pressed }) => [
                        styles.button,
                        styles.editButton,
                        { backgroundColor: colors.primary },
                        pressed && styles.buttonPressed
                    ]}
                    onPress={() => router.push(`/edit/${note.id}`)}
                >
                    <Text style={styles.buttonText}>✎ Editar</Text>
                </Pressable>

                <Pressable 
                    style={({ pressed }) => [
                        styles.button,
                        styles.deleteButton,
                        { backgroundColor: colors.error },
                        pressed && styles.buttonPressed
                    ]} 
                    onPress={handleDelete}
                >
                    <Text style={styles.buttonText}>🗑 Eliminar</Text>
                </Pressable>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingBottom: Spacing.xxl,
        minHeight: '100%',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: 300,
        resizeMode: 'cover',
    },
    content: {
        padding: Spacing.lg,
        marginHorizontal: Spacing.lg,
        marginVertical: Spacing.lg,
        borderRadius: BorderRadius.lg,
        ...Shadow.md,
    },
    date: {
        fontSize: 12,
        marginBottom: Spacing.sm,
        fontWeight: '500',
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: Spacing.lg,
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
    },
    actions: {
        flexDirection: 'row',
        paddingHorizontal: Spacing.lg,
        gap: Spacing.md,
    },
    button: {
        flex: 1,
        paddingVertical: Spacing.lg,
        borderRadius: BorderRadius.lg,
        alignItems: 'center',
        justifyContent: 'center',
        ...Shadow.md,
    },
    buttonPressed: {
        opacity: 0.85,
    },
    editButton: {
        // Color set dynamically
    },
    deleteButton: {
        // Color set dynamically
    },
    buttonText: {
        color: 'white',
        fontWeight: '700',
        fontSize: 15,
    },
});
