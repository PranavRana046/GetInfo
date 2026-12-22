import { loadFiles } from "@/services/StorageService";
import { FileItem } from "@/types/FileItem";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

export default function PdfScreen() {

  const [pdfs, setPdfs] = useState<FileItem[]>([]);
  const router = useRouter();
  useFocusEffect(
    useCallback(() => {
      loadPDFs();
    }, [])
  );

  const loadPDFs = async () => {
    const files = await loadFiles();

    const pdfFiles = files.filter(
      (file) => file.type === "pdf"
    );

    setPdfs(pdfFiles);
  };

  return (
  <View style={styles.container}>
    <FlatList
      data={pdfs}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={
        <Text style={styles.empty}>
          No PDFs saved yet.
        </Text>
      }
      renderItem={({ item }) => (
        <TouchableOpacity
  style={styles.card}
  onPress={() =>
    router.push({
      pathname: "/pdfviewer",
      params: {
        id: item.id,
        uri: item.uri,
        name: item.name,
      },
    })
  }
>
        <View style={styles.card}>
          <Text style={styles.icon}>📕</Text>

          <View style={styles.info}>
            <Text
              style={styles.name}
              numberOfLines={1}
            >
              {item.name}
            </Text>

            <Text style={styles.type}>
              PDF Document
            </Text>
          </View>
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
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#222",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
  },

  icon: {
    fontSize: 32,
    marginRight: 15,
  },

  info: {
    flex: 1,
  },

  name: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },

  type: {
    color: "#00C853",
    marginTop: 4,
    fontSize: 14,
  },
});