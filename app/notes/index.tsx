import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";
import { useCallback, useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { loadNotes } from "@/services/NoteStorageService";
import { NoteItem } from "@/types/NoteItem";

export default function NotesScreen() {
  const [notes, setNotes] = useState<NoteItem[]>([]);

  const loadAllNotes = async () => {
    const data = await loadNotes();
    setNotes(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadAllNotes();
    }, [])
  );

  return (
    <View style={styles.container}>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/notes/create")}
      >
        <Text style={styles.addText}>+ New Note</Text>
      </TouchableOpacity>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No Notes Yet
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}
            onPress={() => router.push({
                pathname: "/notes/viewer",
                params: {
                    id: item.id,
                },
            })}
          >
            <Text style={styles.title}>
              {item.title}
            </Text>

            <Text
              style={styles.content}
              numberOfLines={2}
            >
              {item.content}
            </Text>
          </TouchableOpacity>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    padding: 20,
  },

  addButton: {
    backgroundColor: "#00C853",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },

  addText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  empty: {
    color: "#888",
    textAlign: "center",
    marginTop: 80,
    fontSize: 18,
  },

  card: {
    backgroundColor: "#222",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },

  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  content: {
    color: "#aaa",
    marginTop: 6,
    fontSize: 15,
  },
});