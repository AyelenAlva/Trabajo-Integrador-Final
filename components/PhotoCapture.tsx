import { useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import React from 'react';
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View, useColorScheme } from 'react-native';
import { BorderRadius, Colors, Shadow, Spacing } from '../constants/theme';

interface PhotoCaptureProps {
    onImageSelected: (uri: string) => void;
    currentImage?: string;
}

export default function PhotoCapture({ onImageSelected, currentImage }: PhotoCaptureProps) {
    const [permission, requestPermission] = useCameraPermissions();
    const colorScheme = useColorScheme();
    const colors = colorScheme === 'dark' ? Colors.dark : Colors.light;

    const takePhoto = async () => {
        if (!permission) {
            return;
        }
        if (!permission.granted) {
            const result = await requestPermission();
            if (!result.granted) {
                Alert.alert('Permiso denegado', 'Necesitamos permiso para usar la cámara');
                return;
            }
        }

        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            onImageSelected(result.assets[0].uri);
        }
    };

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            onImageSelected(result.assets[0].uri);
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.surface }]}>
            {currentImage ? (
                <Image source={{ uri: currentImage }} style={styles.preview} />
            ) : (
                <View style={[styles.placeholder, { backgroundColor: colors.border }]}>
                    <Text style={[styles.placeholderText, { color: colors.textSecondary }]}>Sin imagen</Text>
                </View>
            )}

            <View style={styles.buttonContainer}>
                <TouchableOpacity 
                    style={[styles.button, { backgroundColor: colors.primary }, Shadow.md]} 
                    onPress={takePhoto}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>📷 Sacar Foto</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={[
                        styles.button,
                        styles.secondaryButton,
                        {
                            backgroundColor: colors.surface,
                            borderColor: colors.border,
                        }
                    ]}
                    onPress={pickImage}
                    activeOpacity={0.8}
                >
                    <Text style={[styles.buttonText, styles.secondaryButtonText, { color: colors.primary }]}>Galería</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginBottom: Spacing.lg,
        marginHorizontal: Spacing.lg,
        paddingVertical: Spacing.lg,
        borderRadius: BorderRadius.lg,
        ...Shadow.md,
    },
    preview: {
        width: '100%',
        height: 200,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.lg,
    },
    placeholder: {
        width: '100%',
        height: 200,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.lg,
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        fontSize: 16,
        fontWeight: '500',
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: Spacing.md,
        width: '100%',
        paddingHorizontal: Spacing.lg,
    },
    button: {
        padding: Spacing.lg,
        borderRadius: BorderRadius.lg,
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: 'white',
        fontWeight: '700',
        fontSize: 15,
    },
    secondaryButton: {
        borderWidth: 1.5,
    },
    secondaryButtonText: {
        color: 'inherit',
    }
});
