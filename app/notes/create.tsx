import { loadNotes, saveNotes } from "@/services/NoteStorageService";
import { NoteItem } from "@/types/NoteItem";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function CreateNoteScreen() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const { id } = useLocalSearchParams<{
    id?: string;
  }>();

  useEffect(() => {
  if (!id) return;

  const loadNote = async () => {
    const notes = await loadNotes();

    const note = notes.find((item) => item.id === id);

    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  };

  loadNote();
}, [id]);


  const handleSave = async () => {
  if (!title.trim() || !content.trim()) {
    Alert.alert(
      "Missing Information",
      "Please enter both title and content."
    );
    return;
  }

 const notes = await loadNotes();
 console.log("Route Params ID:", id);
 notes.forEach((item) => 
console.log(item.id))

if (id) {
  const updatedNotes = notes.map((item) =>
    item.id === id
      ? {
          ...item,
          title,
          content,
          updatedAt: new Date().toISOString(),
        }
      : item
  );

  await saveNotes(updatedNotes);
} else {
  const newNote: NoteItem = {
    id: Date.now().toString(),
    title,
    content,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  notes.unshift(newNote);

  await saveNotes(notes);
}

router.back();
};
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Title</Text>

      <TextInput
        placeholder="Enter note title..."
        placeholderTextColor="#666"
        style={styles.titleInput}
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Content</Text>

      <TextInput
        placeholder="Write your notes..."
        placeholderTextColor="#666"
        multiline
        value={content}
        onChangeText={setContent}
        style={styles.contentInput}
      />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>
          {id ? "Update Note" : "Save Note"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    padding: 20,
  },

  label: {
    color: "white",
    fontSize: 18,
    marginBottom: 8,
    fontWeight: "600",
  },

  titleInput: {
    backgroundColor: "#222",
    color: "white",
    borderRadius: 10,
    padding: 14,
    fontSize: 18,
    marginBottom: 20,
  },

  contentInput: {
    backgroundColor: "#222",
    color: "white",
    borderRadius: 10,
    padding: 14,
    height: 250,
    textAlignVertical: "top",
    fontSize: 16,
  },

  button: {
    marginTop: 30,
    backgroundColor: "#00C853",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});