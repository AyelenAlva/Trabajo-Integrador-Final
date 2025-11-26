import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Note {
    id: string;
    title: string;
    description: string;
    imageUri: string;
    date: string;
}

const STORAGE_KEY = '@photo_notes_data';

export const getNotes = async (): Promise<Note[]> => {
    try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.error('Error al cargar las notas:', e);
        return [];
    }
};

export const saveNote = async (note: Omit<Note, 'id' | 'date'>): Promise<Note> => {
    try {
        const notes = await getNotes();
        const newNote: Note = {
            ...note,
            id: Date.now().toString(),
            date: new Date().toISOString(),
        };
        const updatedNotes = [newNote, ...notes];
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotes));
        return newNote;
    } catch (e) {
        console.error('Error al guardar la nota:', e);
        throw e;
    }
};

export const updateNote = async (id: string, updates: Partial<Omit<Note, 'id' | 'date'>>): Promise<void> => {
    try {
        const notes = await getNotes();
        const updatedNotes = notes.map((n) =>
            n.id === id ? { ...n, ...updates, date: new Date().toISOString() } : n
        );
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotes));
    } catch (e) {
        console.error('Error al esitar la nota:', e);
        throw e;
    }
};

export const deleteNote = async (id: string): Promise<void> => {
    try {
        const notes = await getNotes();
        const updatedNotes = notes.filter((n) => n.id !== id);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotes));
    } catch (e) {
        console.error('Error al borrar la nota:', e);
        throw e;
    }
};

export const getNoteById = async (id: string): Promise<Note | undefined> => {
    const notes = await getNotes();
    return notes.find((n) => n.id === id);
}
