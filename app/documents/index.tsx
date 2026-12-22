import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { loadFiles } from "@/services/StorageService";
import { FileItem } from "@/types/FileItem";

export default function DocumentsScreen() {
  const [files, setFiles] = useState<FileItem[]>([]);

  const loadDocuments = async () => {
    const savedFiles = await loadFiles();
    setFiles(savedFiles);
  };

  useFocusEffect(
    useCallback(() => {
      loadDocuments();
    }, [])
  );

  const documents = files.filter(
    (file) => file.type === "document"
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={documents}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No Documents saved yet.
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/documentviewer",
                params: {
                  id: item.id,
                  uri: item.uri,
                  name: item.name,
                },
              })
            }
          >
            <Text style={styles.icon}>📄</Text>

            <View style={styles.info}>
              <Text
                style={styles.name}
                numberOfLines={1}
              >
                {item.name}
              </Text>

              <Text style={styles.type}>
                Document
              </Text>
            </View>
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
    padding: 12,
  },

  empty: {
    color: "#888",
    textAlign: "center",
    marginTop: 50,
    fontSize: 18,
  },

  card: {
    backgroundColor: "#222",
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
  },

  icon: {
    fontSize: 42,
    marginRight: 18,
  },

  info: {
    flex: 1,
  },

  name: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },

  type: {
    color: "#00E676",
    marginTop: 6,
    fontSize: 17,
  },
});