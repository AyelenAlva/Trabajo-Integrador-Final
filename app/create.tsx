import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native';
import PhotoCapture from '../components/PhotoCapture';
import { BorderRadius, Colors, Shadow, Spacing } from '../constants/theme';
import { saveNote } from '../services/storage';

export default function CreateNote() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [imageUri, setImageUri] = useState('');
    const router = useRouter();
    const colorScheme = useColorScheme();
    const colors = colorScheme === 'dark' ? Colors.dark : Colors.light;

    const handleSave = async () => {
        if (!title.trim()) {
            Alert.alert('Error', 'El título es obligatorio');
            return;
        }
        if (!imageUri) {
            Alert.alert('Error', 'Debes incluir una fotografía');
            return;
        }

        try {
            await saveNote({
                title,
                description,
                imageUri,
            });
            router.replace('/');
        } catch (error) {
            Alert.alert('Error', 'No se pudo guardar la nota');
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1 }}
        >
            <ScrollView contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}>
                <View style={styles.header}>
                    <Text style={[styles.headerTitle, { color: colors.text }]}>Nueva Nota</Text>
                </View>

                <PhotoCapture onImageSelected={setImageUri} currentImage={imageUri} />

                <View style={styles.formSection}>
                    <Text style={[styles.label, { color: colors.text }]}>Título</Text>
                    <TextInput
                        style={[
                            styles.input,
                            {
                                backgroundColor: colors.surface,
                                borderColor: colors.border,
                                color: colors.text,
                            }
                        ]}
                        value={title}
                        onChangeText={setTitle}
                        placeholder="Escribe un título..."
                        placeholderTextColor={colors.textSecondary}
                    />

                    <Text style={[styles.label, { color: colors.text }]}>Descripción</Text>
                    <TextInput
                        style={[
                            styles.input,
                            styles.textArea,
                            {
                                backgroundColor: colors.surface,
                                borderColor: colors.border,
                                color: colors.text,
                            }
                        ]}
                        value={description}
                        onChangeText={setDescription}
                        placeholder="Escribe una descripción..."
                        placeholderTextColor={colors.textSecondary}
                        multiline
                        numberOfLines={4}
                    />
                </View>

                <TouchableOpacity 
                    style={[styles.saveButton, { backgroundColor: colors.primary }]} 
                    onPress={handleSave}
                    activeOpacity={0.8}
                >
                    <Text style={styles.saveButtonText}>Guardar Nota</Text>
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#f8f9fa',
        flexGrow: 1,
    },
    header: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.light.border,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
    },
    formSection: {
        padding: Spacing.lg,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginTop: Spacing.lg,
        marginBottom: Spacing.sm,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    input: {
        borderWidth: 1,
        borderRadius: BorderRadius.lg,
        padding: Spacing.lg,
        fontSize: 16,
    },
    textArea: {
        minHeight: 120,
        textAlignVertical: 'top',
    },
    saveButton: {
        padding: Spacing.lg,
        borderRadius: BorderRadius.lg,
        alignItems: 'center',
        marginHorizontal: Spacing.lg,
        marginTop: Spacing.xl,
        marginBottom: Spacing.xxl,
        ...Shadow.md,
    },
    saveButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
});
