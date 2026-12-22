import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { loadNotes, saveNotes } from "@/services/NoteStorageService";
import { NoteItem } from "@/types/NoteItem";

export default function NoteViewer() {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const [note, setNote] = useState<NoteItem | null>(null);

  useEffect(
    useCallback(() => {
        loadNote();
    }, [])
  );

  const loadNote = async () => {
    const notes = await loadNotes();

    const selected = notes.find((item) => item.id === id);

    if (selected) {
      setNote(selected);
    }
  };

  const deleteNote = async () => {
    Alert.alert(
      "Delete Note",
      "Are you sure you want to delete this note?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            const notes = await loadNotes();

            const updatedNotes = notes.filter(
              (item) => item.id !== id
            );

            await saveNotes(updatedNotes);

            router.back();
          },
        },
      ]
    );
  };

  if (!note) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>
          Loading...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <ScrollView
        style={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >

        <Text style={styles.title}>
          {note.title}
        </Text>

        <Text style={styles.date}>
          Created:
        </Text>

        <Text style={styles.dateValue}>
          {new Date(note.createdAt).toLocaleString()}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.content}>
          {note.content}
        </Text>

      </ScrollView>

      <View style={styles.buttonContainer}>

        <TouchableOpacity
          style={styles.editButton}
          onPress={() =>
            router.push({
                pathname: "/notes/create",
                params : {
                    id: note.id,
                },
          })
        }
        >
          <MaterialCommunityIcons
            name="pencil-outline"
            size={24}
            color="white"
          />

          <Text style={styles.buttonText}>
            Edit
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={deleteNote}
        >
          <MaterialCommunityIcons
            name="delete-outline"
            size={24}
            color="white"
          />

          <Text style={styles.buttonText}>
            Delete
          </Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    color: "white",
    fontSize: 18,
  },

  contentContainer: {
    flex: 1,
    padding: 20,
  },

  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  date: {
    color: "#00C853",
    fontSize: 14,
    fontWeight: "600",
  },

  dateValue: {
    color: "#888",
    marginTop: 4,
    marginBottom: 20,
  },

  divider: {
    height: 1,
    backgroundColor: "#333",
    marginBottom: 20,
  },

  content: {
    color: "white",
    fontSize: 18,
    lineHeight: 28,
  },

  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#333",
    backgroundColor: "#111",
  },

  editButton: {
    backgroundColor: "#1976D2",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
  },

  deleteButton: {
    backgroundColor: "#D32F2F",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
  },

  buttonText: {
    color: "white",
    marginLeft: 8,
    fontWeight: "bold",
    fontSize: 16,
  },
});